import { language, type Language } from "../i18n";

export function getNotes(lang: Language) {
  const { t } = language(lang);
  return [
    {
      slug: "cloud-desktop",
      title: t("接管云电脑，不用再填地址了", "Take over a cloud desktop without entering an address"),
      date: "2026-12-21",
      project: "VBot",
      summary: t("从唤醒机器到连上桌面，中间还要等一个服务启动。", "The machine can be running while the desktop service is still starting up."),
      sections: [
        {
          heading: t("扫个码，先填地址？", "An address just to scan a code?"),
          paragraphs: [
            t(
              "VBot 在云电脑上打开报表，网页弹出了登录二维码。你点「接管」，旧版工作台却先让你填远程桌面地址。",
              "VBot opens a report on a cloud desktop. The site asks you to scan a QR code to sign in. In the old workbench, clicking “Take over” meant you had to enter the remote desktop address first.",
            ),
            t(
              "工作台已经知道任务在哪台机器上跑。现在点「接管」，它会自己去取地址。如果云电脑在休眠，就先唤醒它。",
              "The workbench already knows which machine is running the task. Now when you click “Take over”, the workbench wakes the machine if needed and looks up the address for you.",
            ),
          ],
        },
        {
          heading: t("机器启动后，还得等桌面", "Waiting for the desktop"),
          paragraphs: [
            t(
              "云电脑的状态变成「运行中」时，提供桌面画面的服务可能还在启动。这时去取地址，后台可能会返回「尚未就绪」。",
              "Even when the machine says “Running”, the service that streams the desktop may still be starting up. If the workbench asks for the address too soon, the backend can reply “Not ready”.",
            ),
            t(
              "遇到这种情况，工作台最多再试五次。拿到临时地址和票据后，先核对站点和路径，再加载桌面。五次都没等到服务启动，才会提示稍后再试。",
              "The workbench retries up to five times. Once it has a temporary address and a ticket, it checks the site and path before loading the desktop. It only asks you to try again later if all five retries fail.",
            ),
            t(
              "如果选择「旁观」，就只能看画面。即使用 Tab 键切换焦点，也不会把键盘输入送到云电脑上。",
              "In view-only mode, you can watch the session. Even if you press Tab to move the focus, the workbench keeps your keystrokes on your own machine.",
            ),
          ],
        },
      ],
      links: [
        { label: t("工作台如何连接云电脑", "How the workbench connects to a cloud desktop"), url: "https://github.com/curu-labs/vbot-app/pull/22" },
        { label: t("后台如何代理桌面连接", "How the backend proxies desktop connections"), url: "https://github.com/curu-labs/vbot-controld/pull/25" },
      ],
    },
    {
      slug: "git-connections",
      title: t("两个 GitHub 连接，选哪个？", "Which GitHub connection should I use?"),
      date: "2026-12-16",
      project: "VBot Hub",
      summary: t(
        "评审 PR 用 GitHub 就够了。要开 Issue 或改文件，再选 GitHub (MCP)。",
        "Use GitHub to review a PR. Choose GitHub (MCP) to open an issue or edit a file.",
      ),
      sections: [
        {
          heading: t("从评审意见到补测试", "From a review comment to a test"),
          paragraphs: [
            t(
              "假设代码评审员在一个 PR 里发现，导出空列表会报错。它建议补一条测试。经你批准，这条意见就能发到 PR 里。用普通的 GitHub 连接就够了。",
              "Suppose the code reviewer spots a bug in a pull request. Exporting an empty list throws an error. The reviewer suggests adding a test and, with your approval, posts that suggestion on the PR. The standard GitHub connection can do all of this.",
            ),
            t(
              "要开一个 Issue 跟踪这个问题，或者新建分支把测试补上，就得用 GitHub (MCP)。这个连接还可以查看 Actions 的运行记录。",
              "To open an issue about the bug or create a branch and add the test, you’ll need GitHub (MCP). It can also look up GitHub Actions runs.",
            ),
          ],
        },
        {
          heading: t("评论也需要写权限", "Comments need write access too"),
          paragraphs: [
            t(
              "普通连接可以提交评审意见，叫它「只读」容易让人误会。即使只用它做评审，也要核对账号能访问哪些仓库、能否发表评论。",
              "Calling the standard connection “read-only” would be misleading. It can post reviews. Even if you only use it for reviews, check which repositories the account can access and where it can post comments.",
            ),
            t(
              "Gitea 也分这两种连接。用自建的 Gitea 时，记得把配置里的示例地址换成自己服务器的地址。",
              "Gitea offers the same two options. If you host your own Gitea instance, replace the example address in the configuration with your server’s address.",
            ),
          ],
        },
      ],
      links: [
        { label: t("GitHub 评审连接配置", "GitHub review connection settings"), url: "https://github.com/curu-labs/vbot-hub/blob/main/mcp/github.json" },
        { label: t("GitHub MCP 连接配置", "GitHub MCP connection settings"), url: "https://github.com/curu-labs/vbot-hub/blob/main/mcp/github-mcp.json" },
        { label: t("两种连接的合入记录", "The pull request that added both connections"), url: "https://github.com/curu-labs/vbot-hub/pull/5" },
      ],
    },
    {
      slug: "resume-after-approval",
      title: t("点下批准时，工作区已经休眠了", "When the workspace goes to sleep before approval"),
      date: "2026-12-14",
      project: "VCoder Cloud",
      summary: t(
        "等回复的进程已经退出，谁来推送分支、创建 PR？",
        "The process waiting for your reply has exited. Who pushes the branch and opens the PR?",
      ),
      sections: [
        {
          heading: t("一条迟到的回复", "A late reply"),
          paragraphs: [
            t(
              "VCoder 发来一份补丁，请你确认能否创建 PR。你晚了半小时才点「批准」。这段时间里，Coder 工作区可能已经休眠，等回复的进程也退出了。",
              "VCoder sends a patch and asks if it can open a pull request. You click “Approve” half an hour later. By then, the Coder workspace may have gone to sleep and the process waiting for your reply may have exited.",
            ),
            t(
              "如果审批请求只存在进程里，这条回复就没处送了。为此，VCoder Cloud 在发出请求时就把提审参数和会话编号写进数据库。",
              "If the request lived only in that process, your reply would have nowhere to go. So when VCoder Cloud asks for approval, it saves the pull request parameters and the session ID in a database.",
            ),
          ],
        },
        {
          heading: t("工作区醒来以后", "Once the workspace wakes up"),
          paragraphs: [
            t(
              "收到批准后，后台会按需唤醒工作区。如果原进程还在，后台就把审批结果交还给它。",
              "When you approve the request, the backend wakes the workspace if necessary. If the original process is still running, the backend passes your decision back to it.",
            ),
            t(
              "如果进程已经退出，后台会读出提审参数，用工作树里的改动创建或更新 PR，再用原来的会话编号启动 VCoder，把结果发回这次会话。",
              "If the process has exited, the backend reads the saved parameters and uses the changes in the worktree to open or update the PR. It then starts VCoder with the original session ID so you get the result in the same conversation.",
            ),
            t(
              "这一步依赖工作区的持久卷。数据库里存着审批记录，没提交的代码还在工作树里。如果工作树已被清理，单靠审批记录恢复不了那份改动。",
              "This depends on the workspace’s persistent volume. The database holds the approval record, but the uncommitted code lives in the worktree. If someone has cleared the worktree, the approval record alone can’t restore those changes.",
            ),
          ],
        },
      ],
      links: [
        { label: t("工作区休眠后的恢复逻辑", "How VCoder Cloud resumes work after sleep"), url: "https://github.com/curu-labs/vcoder-cloud/pull/3" },
        { label: t("从批准到创建 PR 的端到端测试", "End-to-end test from approval to opening a PR"), url: "https://github.com/curu-labs/vcoder-cloud/blob/main/internal/cloudtask/vcoder_e2e_test.go" },
      ],
    },
  ];
}
