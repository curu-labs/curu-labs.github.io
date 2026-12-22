export const notes = [
  {
    slug: "cloud-desktop",
    title: "打开云电脑，为什么还要填地址？",
    date: "2026-12-21",
    project: "VBot",
    summary: "从点击「接管」到看见桌面，工作台要等两次。",
    sections: [
      {
        heading: "等电脑醒来，再等桌面就绪",
        paragraphs: [
          "假设 VBot 在云电脑里打开了一份报表，网页要求你亲自扫码登录。你想接手的就是那个浏览器窗口。旧版工作台却要你先填一个远程桌面地址，哪怕你从没接触过这台机器的配置。",
          "现在，打开桌面时，工作台先检查云电脑的状态。如果机器正在休眠，就发出唤醒请求，等它恢复运行。接下来还有一段容易忽略的时间差。机器已经启动，提供桌面画面的服务可能还没准备好。",
        ],
      },
      {
        heading: "一次连接，一张票据",
        paragraphs: [
          "工作台向控制面申请带票据的临时地址，只加载同一站点下指定路径的桌面。如果服务回答「尚未就绪」，工作台会自动重试，最多五次。等待超过上限，界面会提示稍后重试。",
          "看到画面也有两种情况。接管者可以用键盘和鼠标操作，旁观者只能看。只读模式下，连按 Tab 键也不会把焦点送进远程桌面。",
        ],
      },
    ],
    links: [
      { label: "工作台的连接流程", url: "https://github.com/curu-labs/vbot-app/pull/22" },
      { label: "控制面的桌面代理", url: "https://github.com/curu-labs/vbot-controld/pull/25" },
    ],
  },
  {
    slug: "git-connections",
    title: "为什么有两个 GitHub 连接？",
    date: "2026-12-16",
    project: "VBot Hub",
    summary: "从一条代码评审意见，到一个跟进问题，同一个仓库需要不同的工具。",
    sections: [
      {
        heading: "先看任务到哪一步结束",
        paragraphs: [
          "给代码评审员一项任务，检查一个拉取请求有没有遗漏边界条件。它读完改动，发现空列表会让导出失败，于是在对应的代码行下建议补一条测试。到这里，普通 GitHub 连接就够用了。",
          "如果你还要它把这个问题记到 Issue 里，建一条分支，顺手补上测试，就需要另一组工具。VBot Hub 把这些操作放在 GitHub (MCP) 连接里。Gitea 也有对应的两个入口。",
        ],
      },
      {
        heading: "能发评论，也是一种写入",
        paragraphs: [
          "把两个入口简单叫作「只读」和「可写」容易误导人。代码评审连接已经可以提交意见。真正影响选择的是，岗位还需不需要改文件、管 Issue 或查看构建记录。",
          "选好连接后，还要核对账号能访问哪些仓库。自建 Gitea 的用户尤其要留意，清单里的服务地址只是示例，需要换成自己实例提供的地址。",
        ],
      },
    ],
    links: [
      { label: "GitHub 代码评审清单", url: "https://github.com/curu-labs/vbot-hub/blob/main/mcp/github.json" },
      { label: "GitHub MCP 清单", url: "https://github.com/curu-labs/vbot-hub/blob/main/mcp/github-mcp.json" },
      { label: "两类连接的合入记录", url: "https://github.com/curu-labs/vbot-hub/pull/5" },
    ],
  },
  {
    slug: "resume-after-approval",
    title: "等你批准时，工作区休眠了",
    date: "2026-12-14",
    project: "VCoder Cloud",
    summary: "一次提审可能跨过两次进程启动。工作区醒来后，怎么接上原来的任务？",
    sections: [
      {
        heading: "把等待留给控制面",
        paragraphs: [
          "一处登录问题修好了，测试也跑完了。VCoder 把文件差异送来，请你确认是否推送分支、创建拉取请求。你正在开会。等你点下批准，Coder 工作区已经因空闲而休眠，等着接收决定的进程也退出了。",
          "所以，发出请求时，VCoder Cloud 就把待审批的操作和会话编号一起存进数据库。你的决定有了明确的去处，即使原来的进程已经消失。",
        ],
      },
      {
        heading: "原来的文件还在吗？",
        paragraphs: [
          "收到批准后，控制面会按需唤醒工作区。如果原进程还在，就把决定交给它。否则，控制面用保存的提审参数和工作树里的改动创建或更新拉取请求，再用原会话编号启动 VCoder，告诉它提审结果。",
          "这条恢复路径依赖工作区的持久存储。审批记录只说明你同意了哪一步。如果工作树已被清理，光靠一条批准记录，恢复不了那些还没提交的文件。",
        ],
      },
    ],
    links: [
      { label: "休眠恢复的实现", url: "https://github.com/curu-labs/vcoder-cloud/pull/3" },
      { label: "从审批到提审的端到端测试", url: "https://github.com/curu-labs/vcoder-cloud/blob/main/internal/cloudtask/vcoder_e2e_test.go" },
    ],
  },
];
