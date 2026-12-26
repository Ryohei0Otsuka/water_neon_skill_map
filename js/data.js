export const groups = {
  problem: [
    {
      icon: "◉",
      name: "問題検知",
      detail: "業務・データ・人の流れにある違和感を拾い、見えにくい箇所を早めに捉える力。誰が悪いかではなく、どの流れ・前提・受け渡しを確認すべきかを見る。"
    },
    {
      icon: "▣",
      name: "確認観点整理",
      detail: "断定ではなく、確認すべき観点として整理する力。目的、手順、入力、処理、出力、関係者、影響範囲を分けて考える。"
    },
    {
      icon: "⬡",
      name: "抽象化",
      detail: "実名・実パス・顧客名などの具体情報を避けながら、流れや役割だけを取り出して扱える形にする力。"
    },
    {
      icon: "▦",
      name: "構造化思考",
      detail: "混ざった問題を分解し、原因・前提・影響範囲・関係性として捉える思考。文章だけでは見えにくい流れを地図にする。"
    }
  ],

  work: [
    {
      icon: "↗",
      name: "業務改善",
      detail: "現場の違和感を見つけ、手順・データ・ツール・確認観点で軽くする業務改善力。小さなPoCを会話の材料にし、使われる形を考える。"
    },
    {
      icon: "✦",
      name: "最適設計",
      detail: "最強ではなく最適。人が判断すべきところを残し、止まりやすい部分だけを仕組みで軽くする考え方。"
    },
    {
      icon: "👥",
      name: "認識合わせ",
      detail: "関係者の認識をそろえ、会話を構造化して共通理解へ運ぶ力。画面やメモを、説明ではなく会話の材料として使う。"
    },
    {
      icon: "☷",
      name: "運用意識",
      detail: "作って終わりにせず、引き継ぎ・手順・変更点・運用負荷を意識する姿勢。継続して使われるかを考える。"
    }
  ],

  tech: [
    {
      icon: "◫",
      name: "VBA / CSV / ETL",
      evidence: "実務",
      detail: "業務データの分割・変換・整形。文字コード、クォート、改行、データ仕様差異を考慮した処理。"
    },
    {
      icon: "◎",
      name: "WordPress / PHP / jQuery",
      evidence: "実務",
      detail: "WordPress運用、CSS / jQuery / PHPによる表示調整、既存コード調査・改修。"
    },
    {
      icon: "</>",
      name: "GAS / ローコード",
      evidence: "実務",
      detail: "業務データや入力導線の整理、Google Apps Scriptによる試作、ローコードを使った脱ExcelのPoC。正式導入と試作は区別して扱う。"
    },
    {
      icon: "▧",
      name: "React / Vite / TypeScript",
      evidence: "個人開発",
      detail: "React、Vite、TypeScriptを使った個人開発プロトタイプ。AI支援を活用しながら、構造理解と差し替え可能な実装を進めている。"
    },
    {
      icon: "⌁",
      name: "Python / DB / 通信",
      evidence: "個人開発",
      detail: "Pythonによるデータ処理、DB連携、Web・Android・通信基盤の実装と検証。生成AIを開発支援に活用し、実際の動作と制約を確認する。"
    }
  ],

  projects: [
    {
      type: "github",
      icon: "◆",
      name: "Selected Works",
      badge: "WORKS",
      detail: "業務の導線・対応判断、データ処理、Web保守、入力・確認導線を扱う公開個人作品。",
      works: [
        {
          icon: "⌁",
          name: "KNOT FOUND",
          role: "Web保守・リンク検査",
          url: "https://github.com/Ryohei0Otsuka/knot-found"
        },
        {
          icon: "🗺️",
          name: "Pathless Map",
          role: "導線整理",
          url: "https://github.com/Ryohei0Otsuka/pathless-map"
        },
        {
          icon: "🛡️",
          name: "Staff Guard Map",
          role: "体制整理",
          url: "https://github.com/Ryohei0Otsuka/staff-guard-map"
        },
        {
          icon: "🧭",
          name: "Stuck Map",
          role: "進行・認識整理",
          url: "https://github.com/Ryohei0Otsuka/stuck-map"
        },
        {
          icon: "🍽️",
          name: "TROUBLE DINER",
          role: "対応判断・記録・改善",
          url: "https://github.com/Ryohei0Otsuka/trouble-diner"
        },
        {
          icon: "▧",
          name: "CSVjoiner",
          role: "CSV統合・集計",
          url: "https://github.com/Ryohei0Otsuka/CSVjoiner"
        },
        {
          icon: "▣",
          name: "CardHub",
          role: "入力・確認導線",
          url: "https://github.com/Ryohei0Otsuka/CardHub"
        }
      ]
    },
    {
      icon: "⚠",
      name: "TROUBLE DINER",
      badge: "PoC",
      detail: "受付・状況確認・判断・一次対応・退避・エスカレーション・記録・集計をつなぎ、対応履歴を改善優先度へ変える運用対応PoC。",
      url: "https://github.com/Ryohei0Otsuka/trouble-diner"
    },
    {
      icon: "◈",
      name: "NEPENTHE",
      badge: "README",
      featured: true,
      detail: "リアルタイム映像・音声配信システムの個人開発プロジェクト。Web・Android・配信基盤の統合、低遅延化、品質検証に取り組んでいます。開発中・紹介用README。",
      url: "https://github.com/Ryohei0Otsuka/NEPENTHE",
      linkLabel: "Read project overview"
    }
  ]
};
