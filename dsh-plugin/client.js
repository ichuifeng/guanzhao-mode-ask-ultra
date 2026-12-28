// guanzhao-mode-ask-ultra 浏览器端：在 composer 下方挂一个「深照」按钮。
// 深照 = 自动执行 /shenzhao（悟V9.0 短版，观照输入框里的文本，草稿为空则观照上一条 AI 回复）。
// 观照三问请用 Pro（/guanzhao），避免与 Pro 的命令/按钮冲突。
// 仅 web 界面可见；iOS 原生界面不运行此文件，请用 /shenzhao 命令。
window.__ModuleLoader__.load({
  id: 'dsh-guanzhao-mode-ask-ultra',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    function ShenZhaoButton(props) {
      const { inputActions, useInput } = props
      const [hover, setHover] = React.useState(false)
      const draft = useInput((s) => s.draft) ?? ''

      const onClick = () => {
        const text = (draft || '').trim()
        // 草稿里有文本就深照草稿，否则深照上一条 AI 回复
        inputActions.setDraft(text ? '/shenzhao ' + text : '/shenzhao')
        inputActions.submit()
      }

      const color = hover ? '#c4c4c4' : '#8a8a8a'
      return h('button', {
        type: 'button',
        onClick,
        onMouseEnter: () => setHover(true),
        onMouseLeave: () => setHover(false),
        title: '深照输入框里的文本：用悟V9.0 框架做短版分析（≤300字，回复「完整」看全部七层）',
        'aria-label': '深照输入框里的文本（草稿为空则深照上一条 AI 回复）',
        style: {
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px',
          padding: '2px 10px',
          fontSize: '12px',
          lineHeight: '20px',
          color,
          border: '1px solid rgba(129,140,248,0.45)',
          borderRadius: '999px',
          cursor: 'pointer',
          transition: 'color 120ms ease, background 120ms ease, border-color 120ms ease',
          background: hover ? 'rgba(128,128,128,0.10)' : 'transparent',
          marginRight: '6px',
        },
      },
        h('svg', {
          width: '13', height: '13', viewBox: '0 0 24 24', fill: 'none',
          stroke: 'currentColor', strokeWidth: '1.8',
          strokeLinecap: 'round', strokeLinejoin: 'round',
          style: { display: 'block', flex: 'none' },
        },
          h('path', { d: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z' }),
          h('circle', { cx: '12', cy: '12', r: '3' }),
        ),
        '深照',
      )
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('conversation.composer.dock', () =>
          ctx.slots.register(
            { name: 'conversation.composer.dock', id: 'guanzhao-mode-ask-ultra-shenzhao-button', order: 6 },
            ShenZhaoButton,
          ),
        )
      },
    }
  },
})
