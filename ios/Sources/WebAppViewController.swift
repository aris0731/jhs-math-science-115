import UIKit
import WebKit

final class LocalWebSchemeHandler: NSObject, WKURLSchemeHandler {
    private var stoppedTasks = Set<ObjectIdentifier>()

    private func documentsDataURL() -> URL {
        let docs = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask).first!
        return docs.appendingPathComponent("user_math_science_data.json")
    }

    private func mimeType(for pathExtension: String) -> String {
        switch pathExtension.lowercased() {
        case "html", "htm": return "text/html; charset=utf-8"
        case "css": return "text/css; charset=utf-8"
        case "js", "mjs": return "application/javascript; charset=utf-8"
        case "json": return "application/json; charset=utf-8"
        case "png": return "image/png"
        case "jpg", "jpeg": return "image/jpeg"
        case "svg": return "image/svg+xml"
        case "ico": return "image/x-icon"
        case "webp": return "image/webp"
        case "woff2": return "font/woff2"
        default: return "application/octet-stream"
        }
    }

    func webView(_ webView: WKWebView, start urlSchemeTask: WKURLSchemeTask) {
        let taskId = ObjectIdentifier(urlSchemeTask as AnyObject)
        guard let url = urlSchemeTask.request.url else {
            urlSchemeTask.didFailWithError(NSError(domain: "LocalWebScheme", code: 400))
            return
        }

        let rawPath = url.path
        if rawPath == "/api/lan-info" {
            let payload = #"{"url":"iOS 本機離線 App 模式（所有題庫與錯題皆儲存在本機）","ok":true}"#
            respond(task: urlSchemeTask, taskId: taskId, url: url, statusCode: 200, mime: "application/json; charset=utf-8", data: Data(payload.utf8))
            return
        }

        if rawPath == "/api/load-user-data" {
            let fileURL = documentsDataURL()
            let data = (try? Data(contentsOf: fileURL)) ?? Data("{}".utf8)
            respond(task: urlSchemeTask, taskId: taskId, url: url, statusCode: 200, mime: "application/json; charset=utf-8", data: data)
            return
        }

        if rawPath == "/api/save-user-data" {
            if let body = urlSchemeTask.request.httpBody, !body.isEmpty {
                try? body.write(to: documentsDataURL(), options: .atomic)
            }
            let payload = #"{"ok":true}"#
            respond(task: urlSchemeTask, taskId: taskId, url: url, statusCode: 200, mime: "application/json; charset=utf-8", data: Data(payload.utf8))
            return
        }

        var relativePath = rawPath
        if relativePath.isEmpty || relativePath == "/" {
            relativePath = "index.html"
        } else if relativePath.hasPrefix("/") {
            relativePath.removeFirst()
        }

        guard let webRoot = Bundle.main.resourceURL?.appendingPathComponent("web") else {
            respond(task: urlSchemeTask, taskId: taskId, url: url, statusCode: 404, mime: "text/plain; charset=utf-8", data: Data("Missing web bundle".utf8))
            return
        }

        let fileURL = webRoot.appendingPathComponent(relativePath).standardizedFileURL
        guard fileURL.path.hasPrefix(webRoot.standardizedFileURL.path),
              FileManager.default.fileExists(atPath: fileURL.path),
              let fileData = try? Data(contentsOf: fileURL) else {
            respond(task: urlSchemeTask, taskId: taskId, url: url, statusCode: 404, mime: "text/plain; charset=utf-8", data: Data("Not Found".utf8))
            return
        }

        let mime = mimeType(for: fileURL.pathExtension)
        respond(task: urlSchemeTask, taskId: taskId, url: url, statusCode: 200, mime: mime, data: fileData)
    }

    func webView(_ webView: WKWebView, stop urlSchemeTask: WKURLSchemeTask) {
        let taskId = ObjectIdentifier(urlSchemeTask as AnyObject)
        stoppedTasks.insert(taskId)
    }

    private func respond(task: WKURLSchemeTask, taskId: ObjectIdentifier, url: URL, statusCode: Int, mime: String, data: Data) {
        if stoppedTasks.contains(taskId) {
            stoppedTasks.remove(taskId)
            return
        }
        let headers: [String: String] = [
            "Content-Type": mime,
            "Content-Length": "\(data.count)",
            "Cache-Control": "no-store"
        ]
        if let response = HTTPURLResponse(url: url, statusCode: statusCode, httpVersion: "HTTP/1.1", headerFields: headers) {
            task.didReceive(response)
            task.didReceive(data)
            task.didFinish()
        } else {
            task.didFailWithError(NSError(domain: "LocalWebScheme", code: 500))
        }
    }
}

final class WebAppViewController: UIViewController, WKUIDelegate, WKNavigationDelegate, WKScriptMessageHandler {
    private var webView: WKWebView!
    private let schemeHandler = LocalWebSchemeHandler()

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(red: 0.96, green: 0.97, blue: 0.98, alpha: 1.0)

        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(schemeHandler, forURLScheme: "app")
        config.allowsInlineMediaPlayback = true

        let userContent = WKUserContentController()
        userContent.add(self, name: "iosStore")
        userContent.add(self, name: "iosPrint")
        userContent.add(self, name: "iosExport")

        // Bridge window.print() to native iOS AirPrint
        let printBridge = WKUserScript(
            source: """
            window.print = function() {
              if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iosPrint) {
                window.webkit.messageHandlers.iosPrint.postMessage({});
              }
            };
            """,
            injectionTime: .atDocumentStart,
            forMainFrameOnly: true
        )
        userContent.addUserScript(printBridge)
        config.userContentController = userContent

        let wv = WKWebView(frame: .zero, configuration: config)
        wv.translatesAutoresizingMaskIntoConstraints = false
        wv.uiDelegate = self
        wv.navigationDelegate = self
        wv.allowsBackForwardNavigationGestures = false
        wv.scrollView.contentInsetAdjustmentBehavior = .automatic
        view.addSubview(wv)

        NSLayoutConstraint.activate([
            wv.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor),
            wv.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            wv.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            wv.trailingAnchor.constraint(equalTo: view.trailingAnchor)
        ])

        self.webView = wv
        if let startURL = URL(string: "app://localhost/index.html") {
            wv.load(URLRequest(url: startURL))
        }
    }

    // MARK: - WKScriptMessageHandler
    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        if message.name == "iosStore", let jsonStr = message.body as? String {
            let docs = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask).first!
            let fileURL = docs.appendingPathComponent("user_math_science_data.json")
            try? Data(jsonStr.utf8).write(to: fileURL, options: .atomic)
        } else if message.name == "iosPrint" {
            let controller = UIPrintInteractionController.shared
            let info = UIPrintInfo(dictionary: nil)
            info.outputType = .general
            info.jobName = "115學年度國中數理錯題考卷"
            controller.printInfo = info
            controller.printFormatter = webView.viewPrintFormatter()
            controller.present(animated: true, completionHandler: nil)
        } else if message.name == "iosExport",
                  let dict = message.body as? [String: String],
                  let filename = dict["filename"],
                  let content = dict["content"] {
            let tmpURL = FileManager.default.temporaryDirectory.appendingPathComponent(filename)
            do {
                try Data(content.utf8).write(to: tmpURL, options: .atomic)
                let activity = UIActivityViewController(activityItems: [tmpURL], applicationActivities: nil)
                if let pop = activity.popoverPresentationController {
                    pop.sourceView = view
                    pop.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.midY, width: 1, height: 1)
                }
                present(activity, animated: true)
            } catch {}
        }
    }

    // MARK: - WKUIDelegate (Native iOS Alert / Confirm / Prompt)
    func webView(
        _ webView: WKWebView,
        runJavaScriptAlertPanelWithMessage message: String,
        initiatedByFrame frame: WKFrameInfo,
        completionHandler: @escaping () -> Void
    ) {
        let alert = UIAlertController(title: "115數理錯題本", message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: "確定", style: .default) { _ in completionHandler() })
        present(alert, animated: true)
    }

    func webView(
        _ webView: WKWebView,
        runJavaScriptConfirmPanelWithMessage message: String,
        initiatedByFrame frame: WKFrameInfo,
        completionHandler: @escaping (Bool) -> Void
    ) {
        let alert = UIAlertController(title: "請確認", message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: "取消", style: .cancel) { _ in completionHandler(false) })
        alert.addAction(UIAlertAction(title: "確定", style: .default) { _ in completionHandler(true) })
        present(alert, animated: true)
    }

    func webView(
        _ webView: WKWebView,
        runJavaScriptTextInputPanelWithPrompt prompt: String,
        defaultText: String?,
        initiatedByFrame frame: WKFrameInfo,
        completionHandler: @escaping (String?) -> Void
    ) {
        let alert = UIAlertController(title: "請輸入", message: prompt, preferredStyle: .alert)
        alert.addTextField { tf in tf.text = defaultText }
        alert.addAction(UIAlertAction(title: "取消", style: .cancel) { _ in completionHandler(nil) })
        alert.addAction(UIAlertAction(title: "確定", style: .default) { _ in
            completionHandler(alert.textFields?.first?.text)
        })
        present(alert, animated: true)
    }

    func webView(
        _ webView: WKWebView,
        createWebViewWith configuration: WKWebViewConfiguration,
        for navigationAction: WKNavigationAction,
        windowFeatures: WKWindowFeatures
    ) -> WKWebView? {
        if let url = navigationAction.request.url, url.scheme == "http" || url.scheme == "https" {
            UIApplication.shared.open(url)
        }
        return nil
    }
}
