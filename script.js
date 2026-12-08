const STORAGE_KEY = "retro_archive_novels_v2";

const params = new URLSearchParams(window.location.search);
const isEditMode = params.get("edit") === "1";

// 編集モードでないときは、新規追加・JSON書き出し・リセットボタンを隠す
if (!isEditMode) {
  document.getElementById("toggle-editor-btn")?.classList.add("hidden");
  document.getElementById("export-json-btn")?.classList.add("hidden");
  document.getElementById("reset-demo-btn")?.classList.add("hidden");
}

// 初期サンプル小説（6作品分：tags にジャンル・雰囲気・長さなどのタグを設定）
const INITIAL_NOVELS = [
  {
    "id": "n1",
    "title": "雑草ダービー",
    "series": "藤原さんと鈴木くん",
    "status": "短編",
    "tags": [
      "静か",
      "日常",
      "掌編",
      "短編"
    ],
    "summary": "",
    "body": "　「……藤原さん」\n\n　栗色の髪が、足元でふわふわと揺れている。 僕の前でしゃがむこの少女──藤原さんは、いつもぼうっとしていて何を考えているかわからない。\n\n　部活で使うダンボールを取りに倉庫へ寄った帰り、校舎裏で地面にしゃがみ込む藤原さんを見つけた。先ほどから声をかけているが、全く反応しない。そんなに夢中になって見るようなことがあったのか。例えば見たことのない生物がいたとか、何百万円が落ちていたとか。 そう思って藤原さんの足元を見たが、何もない。ただ雑草が生えているだけ。少し屈んで彼女の肩を軽く叩くと、琥珀色と目が合った。\n\n「鈴木くん」\n\n「藤原さん、何見てるの？」\n\n彼女は少しだけ遅れてから、どの草がいちばん最強か見極めてると返事をした。\n\n「今日は風が強いから、どの草がいちばん動かないか見ているの」\n\nそうなんだ……と困惑する僕のことなど全く気にせず、また草と向き合う藤原さんは、背のいちばん小さい草が一位だろうと語っている。僕はそんな彼女を置いて、部室へと向かった。\n\n　少し気になったので次の日結果を聞くと、四番目に背の高い草が一位だったらしい。藤原さんは意外だったと言っていたが、何が意外なのか、僕にはわからない。"
  },
  {
    "id": "n2",
    "title": "青の名前",
    "series": "藤原さんと鈴木くん",
    "status": "短編",
    "tags": [
      "静か",
      "日常",
      "掌編",
      "短編"
    ],
    "summary": "昨日の青と今日の青は、どこか少し違うらしい。",
    "body": "　放課後の美術室に、絵の具を混ぜる音だけが響く。\n窓際の席で、藤原さんがパレットの上で筆をくるくると回していた。\n\n「……何描くの？」\n\n聞くと、藤原さんは筆を止める。\n\n「空」\n\n藤原さんの手元を見ると、パレットは青一色で染まっていた。\n僕には十分空の色に見えたけれど、藤原さんは納得がいかないのか、また絵の具を足して、筆を回す。\nあまりに慣れた手つきで回すものだから、なんだか心地よくて、夢中で眺めていた。\n\n　すると、藤原さんはぴたりと手を止める。\n\n「こっちは、三時の青」\n\n急にパレットの端を指さして話し始めた藤原さんに、ついていけない。\n\n「これは一時くらいかな」\n\n次に違う場所を指す。\n僕にはどちらも、同じ青に見えた。\n\n「昨日の帰り道の青色が、とってもきれいで」\n\nそう言いながら藤原さんはまた筆を動かしはじめた。くるくる、くるくる。まるで催眠術かのように、その円に目が惹き込まれていく。ずうっとみていると、すこしだけ、色々な青が見えたような気がした。\n\n　その日の帰り道は空を見上げてみたけれど、やっぱり僕にはいつもと同じ、青色に見えた。"
  },
  {
    "id": "n3",
    "title": "西日の音色",
    "series": "藤原さんと鈴木くん",
    "status": "短編",
    "tags": [
      "静か",
      "日常",
      "掌編",
      "短編"
    ],
    "summary": "帰り道、二人だけのコンサート。",
    "body": "　帰り道。階段を下りている途中、藤原さんが急に立ち止まって、危うくぶつかりそうになる。\n\n「どうしたの」\n\n藤原さんは階段の手すりを小さく指差した。西日のせいで、手すりの影が長く階段に伸びている。\n\n「鍵盤みたい」\n\n藤原さんはふわりと笑いながら言う。\n言われてみると、そう見えた。黒い影が段差に合わせて規則的に並んでいる姿に、音楽室のピアノが思い浮かぶ。\n\n「本当だ」\n\nぽつり、と呟いた。藤原さんは一瞬だけ目を丸くしたあと、髪の毛をふわふわと揺らし、鼻歌を歌いながら階段を下りたり、上ったりしはじめた。まるで、ピアノの上をステップしているようだ。\n\n鈴木くんも一緒に弾こう、と誘われたから、僕もステップをしてみた。一段、二段と飛ばして、軽い足取りで鍵盤を踏む藤原さんを、もたつきながら追いかける。目の前の彼女は琥珀色をいつもより少し細めて、きらきらと光らせた。\n\nそんな様子が、観客はいないけれど、二人だけの演奏会みたいで、自然と笑顔になってくる。\n\n　その日は、日が沈むのがやけに早く感じた。"
  },
  {
    "id": "n4",
    "title": "水たまり",
    "series": "藤原さんと鈴木くん",
    "status": "短編",
    "tags": [
      "静か",
      "日常",
      "掌編",
      "短編"
    ],
    "summary": "",
    "body": "　雨上がりの放課後。昇降口を出たところで、道路に背を低くした藤原さんが目に入った。\n視線の先には、アスファルトを大きく抉った水たまりがある。\n\n「……藤原さん？」\n\n声をかけても、返事はない。彼女はスカートの裾を気にするでもなくしゃがみ込み、じっと水面を見つめている。\n\n何かいるのだろうか。そう思って隣からのぞき込むと、そこには濁りのない逆さまの校舎と、切り取られた青空が静かに沈んでいた。\n\n「鈴木くん」\n\n「なに？」\n\n「みて、世界落ちてる」\n\n言われて、もう一度視線を落とす。\n通り抜けた風が水面を揺らすたび、逆さまの校舎の窓がゆらゆらと頼りなくゆがんでいく。まるで、本当に底へ落ちていってしまいそうな。\n\n「あ」\n\n僕が声を漏らした瞬間、藤原さんがそっと指先で水面をつついた。\n広がった波紋に、青空がぐらりと崩れていく。\n\n「ふふ、壊れちゃった」\n\n満足そうにつぶやいて、彼女はまた、ゆっくりと形を戻し始めた水たまりをのぞき込んだ。\n\n　僕にはただの放課後の水たまりにしか見えないのに。彼女の瞳には、僕の知らない、もっと別の世界が映っているようだった。"
  },
  {
    "id": "n5",
    "title": "1/fゆらぎ",
    "series": "藤原さんと鈴木くん",
    "status": "完結",
    "tags": [
      "静か",
      "日常",
      "掌編",
      "短編"
    ],
    "summary": "",
    "body": "　HRが終わり、美術室へと向かう。今日は部活動はない。──けど、彼女はきっといるだろう。\n\nドアを開けると、やっぱり、窓際で外を眺める藤原さんがいた。綺麗に並んだ机の間を通り、窓へ近づいた。ふわふわの髪の毛で、顔が隠れている。\n\n「……寝てる」\n\nゆっくりと顔が持ち上がり、ぱち、と目が開いた。\n\n「おはよう」\n\n藤原さんはふふ、と少しだけ笑った。寝起きだろうけど、いつもと雰囲気は変わらない。\n\n「お昼寝？」\n\n「うん、葉っぱの音がとても心地よくて、眠っちゃった」\n\n少し耳を澄まして、葉っぱの音を聴こうとした。さわさわ、と、葉が風にそよぐ。なんだか聞いたことがある。自然界には、人間が本能的に心地よいと感じるリズムがあるって。\n\n確か、\n\n「1/fゆらぎ」\n\n「規則的だけど、不規則なリズム」\n\n藤原さんはそうつぶやいて、また窓の外に視線を戻した。葉の擦れ合う音が、僕たちの間に優しく流れ込む。\n木漏れ日が、彼女の髪の上で不規則に明滅している。\n\n「本当だ、心地いい」\n\n　僕は小さく笑って、彼女の隣でそっと目を閉じた。"
  },
  {
    "id": "n6",
    "title": "没",
    "series": "藤原さんと鈴木くん",
    "status": "短編",
    "tags": [
      "静か",
      "短編"
    ],
    "summary": "",
    "body": "　藤原さんは絵が上手だ。\n\n　前に一度、彼女が絵を描いているところを見た。独特な色づかいと、挑戦的な構図。凡人には思いつかないようなものを、すらすらと描いてみせる。\n\n　何度か真似して描こうとしたことがある。あの不思議な世界観や、奇妙で魅力的なタッチを。でも、圧倒的な差があった。いや、そもそも筆が動かなかったんだ。おそらく、僕と彼女の間には大きな大きな壁がある。“想像力”という壁が。\n\n　まず、世界の見え方が違うのだろう。僕はナナホシテントウの背中が本当に七つの星なのか考えないし、どのくらいの確率で雲がドーナツ型になるのか計算しない。きっと、藤原さんには僕とは全く違う世界が見えているのだろう。\n\n　そんなことを、彼女の隣で考える。薄緑色のカーテンの隙間から、日光が僕らを照らした。明るい彼女の髪がきらきらと光って、ひどく眩しく映った。\n\n「……藤原さん」\n\n　隣にいる彼女は、ふわりと顔を上げた。\n\n「どうしたら、藤原さんみたいな絵が描ける？」\n\n　間違えた、と思った。そんなことを聞いたって、きっと分かるはずがない。世界の見え方から違うのに、同じような絵が描けるわけがない。\n\n　藤原さんは数秒俯いたあと、もう一度顔を上げた。\n\n「……どうしたら、鈴木くんみたいな絵が描ける？」\n\n　目が合う。色素の薄いまつ毛が彼女の目を隠していて、表情がまるで分からない。しかし、口元には微かな笑みが浮かんでいる。\n\n　言葉に詰まった。僕みたいな絵、が何なのか分からなかった。あの単調でつまらない絵が浮かぶ。しかし、“みたいな”に当たる部分が見つからない。\n\n「わたしにも分からない。“わたしみたいな”がどんなところを言っているのか、鈴木くんがわたしの絵の何を見たのか」\n\n「僕は、藤原さんのあの独特な世界観が好きなんだ」\n\n「“独特”は、その人の”普通”なの。わたしも、鈴木くんのあの”独特”なタッチがすき」\n\n　藤原さんは細々とした声で、やさしく言った。どこか温かな空気が僕を包み込んでくれたような感覚がして、霧がかっていた頭がすっと晴れた。\n\n　気がつけば、自然と筆が動いていた。スケッチブックには、細く繊細なタッチで、至って普通の温かな風景が描かれていく。\n\n　ナナホシテントウはロクホシテントウかもしれないし、ドーナツ型の雲は意外と簡単にできるのかもしれない。難しいことなんか考えなくてもいい。自分に見えている世界を、そのまま映せばいいのだ。\n\n　窓の外を見れば、いつもの景色は今までよりずっと色鮮やかで、目がくらくらした。"
  },
  {
    "id": "n_1796727393629",
    "title": "綺麗なお人形",
    "series": "単発",
    "status": "完結",
    "tags": [
      "サイコホラー",
      "サスペンス",
      "青春"
    ],
    "summary": "歪んだ愛じゃないし、そこに愛とか元からない。",
[
  {
    "id": "n1",
    "title": "雑草ダービー",
    "series": "藤原さんと鈴木くん",
    "status": "短編",
    "tags": [
      "静か",
      "日常",
      "掌編",
      "短編"
    ],
    "summary": "",
    "body": "　「……藤原さん」\n\n　栗色の髪が、足元でふわふわと揺れている。 僕の前でしゃがむこの少女──藤原さんは、いつもぼうっとしていて何を考えているかわからない。\n\n　部活で使うダンボールを取りに倉庫へ寄った帰り、校舎裏で地面にしゃがみ込む藤原さんを見つけた。先ほどから声をかけているが、全く反応しない。そんなに夢中になって見るようなことがあったのか。例えば見たことのない生物がいたとか、何百万円が落ちていたとか。 そう思って藤原さんの足元を見たが、何もない。ただ雑草が生えているだけ。少し屈んで彼女の肩を軽く叩くと、琥珀色と目が合った。\n\n「鈴木くん」\n\n「藤原さん、何見てるの？」\n\n彼女は少しだけ遅れてから、どの草がいちばん最強か見極めてると返事をした。\n\n「今日は風が強いから、どの草がいちばん動かないか見ているの」\n\nそうなんだ……と困惑する僕のことなど全く気にせず、また草と向き合う藤原さんは、背のいちばん小さい草が一位だろうと語っている。僕はそんな彼女を置いて、部室へと向かった。\n\n　少し気になったので次の日結果を聞くと、四番目に背の高い草が一位だったらしい。藤原さんは意外だったと言っていたが、何が意外なのか、僕にはわからない。"
  },
  {
    "id": "n2",
    "title": "青の名前",
    "series": "藤原さんと鈴木くん",
    "status": "短編",
    "tags": [
      "静か",
      "日常",
      "掌編",
      "短編"
    ],
    "summary": "昨日の青と今日の青は、どこか少し違うらしい。",
    "body": "　放課後の美術室に、絵の具を混ぜる音だけが響く。\n窓際の席で、藤原さんがパレットの上で筆をくるくると回していた。\n\n「……何描くの？」\n\n聞くと、藤原さんは筆を止める。\n\n「空」\n\n藤原さんの手元を見ると、パレットは青一色で染まっていた。\n僕には十分空の色に見えたけれど、藤原さんは納得がいかないのか、また絵の具を足して、筆を回す。\nあまりに慣れた手つきで回すものだから、なんだか心地よくて、夢中で眺めていた。\n\n　すると、藤原さんはぴたりと手を止める。\n\n「こっちは、三時の青」\n\n急にパレットの端を指さして話し始めた藤原さんに、ついていけない。\n\n「これは一時くらいかな」\n\n次に違う場所を指す。\n僕にはどちらも、同じ青に見えた。\n\n「昨日の帰り道の青色が、とってもきれいで」\n\nそう言いながら藤原さんはまた筆を動かしはじめた。くるくる、くるくる。まるで催眠術かのように、その円に目が惹き込まれていく。ずうっとみていると、すこしだけ、色々な青が見えたような気がした。\n\n　その日の帰り道は空を見上げてみたけれど、やっぱり僕にはいつもと同じ、青色に見えた。"
  },
  {
    "id": "n3",
    "title": "西日の音色",
    "series": "藤原さんと鈴木くん",
    "status": "短編",
    "tags": [
      "静か",
      "日常",
      "掌編",
      "短編"
    ],
    "summary": "帰り道、二人だけのコンサート。",
    "body": "　帰り道。階段を下りている途中、藤原さんが急に立ち止まって、危うくぶつかりそうになる。\n\n「どうしたの」\n\n藤原さんは階段の手すりを小さく指差した。西日のせいで、手すりの影が長く階段に伸びている。\n\n「鍵盤みたい」\n\n藤原さんはふわりと笑いながら言う。\n言われてみると、そう見えた。黒い影が段差に合わせて規則的に並んでいる姿に、音楽室のピアノが思い浮かぶ。\n\n「本当だ」\n\nぽつり、と呟いた。藤原さんは一瞬だけ目を丸くしたあと、髪の毛をふわふわと揺らし、鼻歌を歌いながら階段を下りたり、上ったりしはじめた。まるで、ピアノの上をステップしているようだ。\n\n鈴木くんも一緒に弾こう、と誘われたから、僕もステップをしてみた。一段、二段と飛ばして、軽い足取りで鍵盤を踏む藤原さんを、もたつきながら追いかける。目の前の彼女は琥珀色をいつもより少し細めて、きらきらと光らせた。\n\nそんな様子が、観客はいないけれど、二人だけの演奏会みたいで、自然と笑顔になってくる。\n\n　その日は、日が沈むのがやけに早く感じた。"
  },
  {
    "id": "n4",
    "title": "水たまり",
    "series": "藤原さんと鈴木くん",
    "status": "短編",
    "tags": [
      "静か",
      "日常",
      "掌編",
      "短編"
    ],
    "summary": "",
    "body": "　雨上がりの放課後。昇降口を出たところで、道路に背を低くした藤原さんが目に入った。\n視線の先には、アスファルトを大きく抉った水たまりがある。\n\n「……藤原さん？」\n\n声をかけても、返事はない。彼女はスカートの裾を気にするでもなくしゃがみ込み、じっと水面を見つめている。\n\n何かいるのだろうか。そう思って隣からのぞき込むと、そこには濁りのない逆さまの校舎と、切り取られた青空が静かに沈んでいた。\n\n「鈴木くん」\n\n「なに？」\n\n「みて、世界落ちてる」\n\n言われて、もう一度視線を落とす。\n通り抜けた風が水面を揺らすたび、逆さまの校舎の窓がゆらゆらと頼りなくゆがんでいく。まるで、本当に底へ落ちていってしまいそうな。\n\n「あ」\n\n僕が声を漏らした瞬間、藤原さんがそっと指先で水面をつついた。\n広がった波紋に、青空がぐらりと崩れていく。\n\n「ふふ、壊れちゃった」\n\n満足そうにつぶやいて、彼女はまた、ゆっくりと形を戻し始めた水たまりをのぞき込んだ。\n\n　僕にはただの放課後の水たまりにしか見えないのに。彼女の瞳には、僕の知らない、もっと別の世界が映っているようだった。"
  },
  {
    "id": "n5",
    "title": "1/fゆらぎ",
    "series": "藤原さんと鈴木くん",
    "status": "完結",
    "tags": [
      "静か",
      "日常",
      "掌編",
      "短編"
    ],
    "summary": "",
    "body": "　HRが終わり、美術室へと向かう。今日は部活動はない。──けど、彼女はきっといるだろう。\n\nドアを開けると、やっぱり、窓際で外を眺める藤原さんがいた。綺麗に並んだ机の間を通り、窓へ近づいた。ふわふわの髪の毛で、顔が隠れている。\n\n「……寝てる」\n\nゆっくりと顔が持ち上がり、ぱち、と目が開いた。\n\n「おはよう」\n\n藤原さんはふふ、と少しだけ笑った。寝起きだろうけど、いつもと雰囲気は変わらない。\n\n「お昼寝？」\n\n「うん、葉っぱの音がとても心地よくて、眠っちゃった」\n\n少し耳を澄まして、葉っぱの音を聴こうとした。さわさわ、と、葉が風にそよぐ。なんだか聞いたことがある。自然界には、人間が本能的に心地よいと感じるリズムがあるって。\n\n確か、\n\n「1/fゆらぎ」\n\n「規則的だけど、不規則なリズム」\n\n藤原さんはそうつぶやいて、また窓の外に視線を戻した。葉の擦れ合う音が、僕たちの間に優しく流れ込む。\n木漏れ日が、彼女の髪の上で不規則に明滅している。\n\n「本当だ、心地いい」\n\n　僕は小さく笑って、彼女の隣でそっと目を閉じた。"
  },
  {
    "id": "n6",
    "title": "没",
    "series": "藤原さんと鈴木くん",
    "status": "短編",
    "tags": [
      "静か",
      "短編"
    ],
    "summary": "",
    "body": "　藤原さんは絵が上手だ。\n\n　前に一度、彼女が絵を描いているところを見た。独特な色づかいと、挑戦的な構図。凡人には思いつかないようなものを、すらすらと描いてみせる。\n\n　何度か真似して描こうとしたことがある。あの不思議な世界観や、奇妙で魅力的なタッチを。でも、圧倒的な差があった。いや、そもそも筆が動かなかったんだ。おそらく、僕と彼女の間には大きな大きな壁がある。“想像力”という壁が。\n\n　まず、世界の見え方が違うのだろう。僕はナナホシテントウの背中が本当に七つの星なのか考えないし、どのくらいの確率で雲がドーナツ型になるのか計算しない。きっと、藤原さんには僕とは全く違う世界が見えているのだろう。\n\n　そんなことを、彼女の隣で考える。薄緑色のカーテンの隙間から、日光が僕らを照らした。明るい彼女の髪がきらきらと光って、ひどく眩しく映った。\n\n「……藤原さん」\n\n　隣にいる彼女は、ふわりと顔を上げた。\n\n「どうしたら、藤原さんみたいな絵が描ける？」\n\n　間違えた、と思った。そんなことを聞いたって、きっと分かるはずがない。世界の見え方から違うのに、同じような絵が描けるわけがない。\n\n　藤原さんは数秒俯いたあと、もう一度顔を上げた。\n\n「……どうしたら、鈴木くんみたいな絵が描ける？」\n\n　目が合う。色素の薄いまつ毛が彼女の目を隠していて、表情がまるで分からない。しかし、口元には微かな笑みが浮かんでいる。\n\n　言葉に詰まった。僕みたいな絵、が何なのか分からなかった。あの単調でつまらない絵が浮かぶ。しかし、“みたいな”に当たる部分が見つからない。\n\n「わたしにも分からない。“わたしみたいな”がどんなところを言っているのか、鈴木くんがわたしの絵の何を見たのか」\n\n「僕は、藤原さんのあの独特な世界観が好きなんだ」\n\n「“独特”は、その人の”普通”なの。わたしも、鈴木くんのあの”独特”なタッチがすき」\n\n　藤原さんは細々とした声で、やさしく言った。どこか温かな空気が僕を包み込んでくれたような感覚がして、霧がかっていた頭がすっと晴れた。\n\n　気がつけば、自然と筆が動いていた。スケッチブックには、細く繊細なタッチで、至って普通の温かな風景が描かれていく。\n\n　ナナホシテントウはロクホシテントウかもしれないし、ドーナツ型の雲は意外と簡単にできるのかもしれない。難しいことなんか考えなくてもいい。自分に見えている世界を、そのまま映せばいいのだ。\n\n　窓の外を見れば、いつもの景色は今までよりずっと色鮮やかで、目がくらくらした。"
  },
  {
    "id": "n_1796727393629",
    "title": "綺麗なお人形",
    "series": "単発",
    "status": "完結",
    "tags": [
      "サイコホラー",
      "サスペンス",
      "青春"
    ],
    "summary": "歪んだ愛じゃないし、そこに愛とか元からない。",
    "body": "　きっかけは、クラスで行われたお楽しみ会だった。火薬の匂いと、クラスメイトの笑い声、カラフルな紙切れ。全てが僕にとって苦くて苦しくて、ひっそりと教室を抜け出した。それがいけなかったんだろう。小学六年生の男児には、あまりにもそれは刺激的すぎた。一階上に上がって、そのまま突き進んだ、一番奥にある空き教室。そこに、彼女はいた。光のない真っ黒な瞳、色白な肌に映える傷跡。彼女は僕を見て何も言わずに、一度あげた視線をそっと戻した。\n\n「……おたのしみ会は」\n\n　沈黙を先に破ったのは意外にも彼女で、今生まれてはじめて声を発したかのような拙い滑舌と掠れた声が、また僕の心を震わせる。\n\n「……あ、えっと、僕そういうの苦手で……」\n「ふうん……」\n\n　彼女の手がここに座ってと床に置かれたので、それに従って隣にぽすん、と座った。教室には、僕の鼓動だけが響いていた。彼女をじっと見つめても、目は合わない。このまつ毛何センチあるんだろうとか、髪の毛きれいだなあとか思いながら、何もない時間を過ごした。ふと視界に入った時計を確認すると、チャイムの1分前だったので、立ち上がって教室を後にした。綺麗な、まるでお人形のような子だったなあ。\n\n　それから僕たちは空き教室でよく話すようになった。次第に彼女も心を開き、たまに少しだけ口角も上がるようになった。それが僕はひたすらに嬉しくて、ずっとこの時間が続けばいいのになとか思ったりしていた。\n\n　──だから、今とても不思議だ。目の前に転がる彼女の死体。ひたすらに寒気がおさまらない。ずっと手足が震えている。僕の鼓動は、空き教室にいたときと比べものにならないほど大きな音だった。ああ、\n\n　──美しい。\n\n　綺麗だ、すごく綺麗。本当にお人形のようだ。これで本当に僕、僕の、僕だけのお人形。どうせこの家にはもう誰もこない。せっかくだから玄関にでも飾ろうか。きっと僕は、はなから君の中身になんか興味はなかったんだろう。だって君の名前も年齢もクラスも番号もなにも知らない。覚えていない。君の笑顔は、お人形の顔パーツの一部にすぎない。初めて見たときから、君は僕のお人形だったよ。\n\n　僕は人形についた真っ赤な塗料をタオルで拭って、髪をくしで丁寧にといてから、玄関まで運んで壁に立てかけた。\n\n「服とかってどこで買うのがいいんだろうか、今度クラスの女子にでも聞いてみるかな」\n\n　エアコンの風が、ふわりと人形の髪を靡かせた。"
  },
  {
    "id": "n_1796727456165",
    "title": "ピザが食べたい",
    "series": "単発",
    "status": "完結",
    "tags": [
      "SF",
      "ファンタジー"
    ],
    "summary": "",
    "body": "　「ピザ食べたいな」\n\n　なんとなくそう思って、ぽつりと呟くと、隣にいた彼が反応した。\n\n「いいですね、ピザ。焼きましょう」\n\n　こくりと頷く。ピザなんて食べられやしないと、分かっていながら。次第に瞼が重くなり、抗うこともできずに目を閉じた。\n\n　いらっしゃいませ、と先ほどまで隣にいた彼が、目の前で接客している。それを見て、走馬灯だと悟った。\n\n　ここは、私が彼と出会ったピザ屋だ。もともと彼は、このピザ屋で店員をしていた。ワンオペで。\n\n　とある研究施設の中にあったピザ屋で、客も多くはなかったおかげか、彼は特に忙しそうにはしていなかった。私ともよく話してくれた。きっと私は、そんな彼にどこか惹かれていたのだろう。\n\n「仁美さん、いつも来てくださいますけど、こんなしょぼいピザ屋でいいんですか？ 客もいないですし。つまらないでしょう」\n\n「いやいや、いちばん美味しいの、ここのピザが。それに、店員さんがいる」\n\n　店内には私以外の客はおらず、いつも彼と二人きりだった。何気ない会話を交わしながら、ピザを焼く彼の姿を眺めていた。\n\n　──そんなある日、事件は起こった。\n\n　いつものようにピザを食べていると、耳を突き破るような爆発音が施設内に鳴り響いた。途端に、辺りは真っ赤な炎と黒煙に包まれた。\n\n「──仁美さん、聞こえますか。俺です」\n\n「聞こえてるよ。もし見えていたら、腕を掴んで。施設から出よう」\n\n　私たちを隔てる煙を腕で払い、彼に向かって手を差し出した。そっと腕が掴まれる。\n\n「離さないでくださいね」\n\n　そう伝えながら、出口へと急いだ。\n\n　道中、施設の人たちの悲鳴や助けを求める声が聞こえたが、生憎、そこまで関係性のない人を助けるような善意も余裕も持ち合わせていなかった。ただ、ただ私は彼と一緒に逃げたかったのだ。\n\n　ようやくたどり着いた出口から外へ出る。\n\n　勝手に、きっと暖かくて爽やかな街並みが私たちを迎えてくれると思っていた。けれど、そこにあったのは、ただの絶望だった。\n\n　まず、人は誰もいない。風化してボロボロになったビルの欠片が地面に積み重なり、建物には蔦が生い茂っていた。\n\n　その景色を見て、私は気づいた。\n\n　そうだ、この街はすでに終わっていた。\n\n　地球温暖化による環境問題、自然災害、戦争……それらが最悪なタイミングで重なってしまった20XX年。\n\n　ずっと前から予知されていた未来に備え、この研究施設は建設された。世界を変えられないのなら、人類を変えてしまおうと。\n\n　不老不死を目指し、幾千もの人々を犠牲にして研究を行ってきた。私も彼も、その研究対象だった。\n\n　研究の内容は過酷だった。研究中は自我を持つことすら許されない。人間ではなく、ただの個体として扱われ、毎日毎日薬を打たれ、副作用に苦しめられる。\n\n　きっと、あんな日々を送っていれば、恨みを抱く者もいる　だろう。今日の事件は、そんな人間が復讐のために、自分を犠牲にしてまで計画したものなのだろう。\n\n　どのみち世界が終わるのならば、生き続けるのはしんどいだけだ。ならば、せめて最後に復讐を。\n\n「外がこんな風になってたなんて」\n\n　彼は独り言のように呟いた。\n\n　施設内にはテレビもスマートフォンもなく、窓すらなかったため、外の様子など知る由もなかった。何十年もの間、そんな場所に軟禁されていたのだから、私たちが外で何が起きていたのか知るはずもなかった。\n\n　ただ、私がそれを知っていたのは、後から施設に入ってきた人間だからだ。段々と世界が崩れ始めた頃、私は捕獲され、施設へと連れ込まれた。\n\n「……これから、どうしましょうか」\n\n「とりあえず、食料探しかなあ」\n\n「そうですね……でも、一旦休ませてくれませんか？ ちょっと色々起こりすぎて」\n\n　彼はそう言いながら、灰色の瓦礫にしゃがみ込んだ。話しているうちに、段々といつもの調子を取り戻していく彼を見て、私は安心した。けれど、その途端、一気に疲れが押し寄せてきた。\n\n　私も彼の隣に座り、一息ついた。\n\n　──仁美さん、仁美さん。\n\n　頭の上で、少しずつ大きくなる声を聞き、はっと目が覚めた。\n\n　走馬灯ではなかったようだ。目線を上げると、何かを持った彼と目が合った。\n\n「見てください。スーパーと思わしき建物から掘り出してきました」\n\n　見ると、それは恐らく冷凍食品のピザだった。\n\n「ちょっと温いですが……何も食べないよりは、マシだと思います」\n\n　ぴり、と包装が破れる。中から色素の薄い、少し湿ったマルゲリータを取り出した。彼は一切れちぎり、私に差し出した。\n\n「……固いし、おいしくないね」\n\n「はは、そうですね」\n\n　ピザは冷たいし、固いし、おいしくない。むしろ、不味い。\n\n　きっと、今いるここが幸せで暖かい場所だったら、飲み込むことさえ難しかっただろう。\n\n　全くもってお腹が満たされた気にはならなかったけれど、美味しくないと笑い合うこの空気で、灰色の世界が少し色づき始めたような気がした。"
  },
  {
    "id": "n_1796727533159",
    "title": "エンジェルナンバー（仮）",
    "series": "単発",
    "status": "執筆中",
    "tags": [
      "現代ファンタジー",
      "ヒューマンドラマ"
    ],
    "summary": "",
    "body": "「ごめーん、他に好きピできちゃった、そういうことだから、じゃあね♡」\n\n　俺の人生クソだ。仕事が続いた期間、平均2ヶ月、所持金3000円。しかもさっき彼女にフラれた。挙げ句の果て、今母親から金をせびられている。\n\n「……だから、今金ねーんだってば」\n\n　1000円でいいから、と少しずつ甲高くなるねだり声が俺に母親じゃなくて女を感じさせようとしてきて気分が悪い。なにが1000円だ。どうせまたホストに騙されてうん万円の請求をされるんだろう。\n\n『今度リョーのバースデーなの』\n\n　毎回毎回、俺は彼氏でも客でもなく、息子だっていうのに。俺はスピーカーから漏れ出す、息の混じった甘ったるい空気をちぎるように通話を切った。\n\n「……っはぁ……」\n\n　幸いにも、今の仕事は続いている。コンビニ夜勤。意外とすることが多くて大変だが、人も少ないし助かる。先輩もいい人なので、最長記録を更新できそうだ。このままいけば、4ヶ月は続くんじゃないか。\n　\n　蛍光灯が手元を照らす。さっき晩飯を買ったレシートが目に入った。おにぎり一個、222円。\n\n「調和・信頼、か……」\n\n　この状況で、どこにそんなもんあんだよ。目線を上げると、一台の白い車があった。ナンバーは……2、2、2。\n\n　昔から、こういう数字には妙に縁がある。時計の表示やレシート、車のナンバー。何気ない数字に、意味を見出してしまう。もうそれは癖みたいなもので、なんで、とかは考えないようにした。\n\n　もう人もいない夜道を歩いて、アパートの一室へ帰る。この時間はいつも虚しい。一気に静かになった感じがして、さっきまで考えもよらなかったことがぐるぐる頭の中に浮かんでくる。俺ってなんで空っぽなんだろうな。こんな人生歩んで意味あんのかな。ぐるぐる、ぐるぐる。現れてくれればいいのにな。神様が、俺の目の前に。\n\n　俺の目の前に神様でも現れて、こんな人生変えてくれればいいのに。\n\n「人間さん、だいじょうぶですか？」\n\n　ああ、やっぱり俺の人生クソだ。こんな時間に、目の前に小さな子供がいる。このまま誘拐犯だと勘違いされて捕まるんだろうな。てか、なんで子供がこんな時間に……天使の輪っかみたいなのも見えるし、幻覚かもしれない。\n\n　……天使の輪っか？\n\n「人間さん、きこえてます？」"
  },
  {
    "id": "n_1796731230493",
    "title": "A組の佐藤",
    "series": "単発",
    "status": "執筆中",
    "tags": [
      "静か",
      "青春",
      "ヒューマンドラマ"
    ],
    "summary": "佐藤が死んだ。",
    "body": "　真っ白な地面を、さくり、さくりと音を立てて歩く。その沈んでいく足だけが、やけに重たかった。\n\n　霧で遮られた視界が、余計に孤独を感じさせる。手も悴む真冬、たった一つの知らせで、心まで凍りつくとは。\n\n「佐藤が亡くなった」\n\n　A組の佐藤。クラスのムードメーカーで、いつもうるさくて能天気なアイツ。教室の隅で読書をしている俺に、しつこく話しかけてきたアイツ。しょっちゅう授業で居眠りしては、怒られてたアイツ。そんな佐藤が、死んだ。原因は交通事故らしい。\n\n　重たい足取りでたどり着いた学校は、見慣れているはずなのに、少しばかり暗く見えた。こつこつと足音を廊下に響かせながら、一歩、また一歩と教室へ近づく。\n\n　そうして入った教室は、場所を間違えたんじゃないかと思えるほど静かだった。掲示板に貼られた「活気あふれる2年A組」と書かれた紙、その下にある笑顔に満ちた集合写真が、やけに目立つ。\n\n　佐藤の席に視線を移すも、当然そこにアイツの姿はない。\n\n「……なぁ」\n\n　ぼーっとひとり考え事をしていると、後ろから声をかけられた。"
  }
];

// イラストデータ
const ILLUSTRATIONS = [
  {
    title: "image01",
    tag: "",
    imageUrl: "",
    note: "imageUrl に画像パスやURLを入れると表示されます。"
  },
  {
    title: "image02",
    tag: "",
    imageUrl: "",
    note: "imageUrl に画像パスやURLを入れると表示されます。"
  },
  {
    title: "image03",
    tag: "",
    imageUrl: "",
    note: "imageUrl に画像パスやURLを入れると表示されます。。"
  }
];

// キャラクター設定
const CHARACTERS = [
  {
    name: "to be continue...",
    role: "",
    profile: ""
  }
];

// シリーズ設定
const SERIES_DATA = [
  {
    title: "藤原さんと鈴木くん",
    order: "推奨順：雑草ダービー → 青の名前",
    desc: "不思議な感性を持つ少女と、至って平凡な少年の、少し変わった日常を描く。"
  }
];

// 世界観設定
const WORLD_DATA = [
  {
    term: "to be continue...",
    category: "",
    desc: ""
  }
];

let novels = [];
let selectedNovelId = null;
let viewMode = "series"; // デフォルトはシリーズ別表示 ("series" | "flat")

function cloneInitialNovels() {
  return JSON.parse(JSON.stringify(INITIAL_NOVELS));
}

function normalizeTags(rawTags) {
  if (Array.isArray(rawTags)) {
    return rawTags.map((t) => String(t).trim()).filter(Boolean);
  }
  return String(rawTags || "")
    .split(/[,、]/)
    .map((t) => t.trim())
    .filter(Boolean);
}

function loadNovels() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((n) => ({
          ...n,
          series: n.series || "未分類シリーズ",
          tags: normalizeTags(n.tags)
        }));
      }
    }
  } catch (e) {
    console.error("読み込みエラー:", e);
  }
  return cloneInitialNovels();
}

function saveNovels() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(novels));
  } catch (e) {
    console.error("保存エラー:", e);
  }
}

function getFilteredNovels() {
  const keyword = document.getElementById("search-keyword").value.trim().toLowerCase();
  const selectedSeries = document.getElementById("filter-series").value;
  const selectedTag = document.getElementById("filter-tag").value;

  return novels.filter((novel) => {
    if (selectedSeries && (novel.series || "未分類シリーズ") !== selectedSeries) {
      return false;
    }
    if (selectedTag && !novel.tags.includes(selectedTag)) {
      return false;
    }
    if (keyword) {
      const haystack = [
        novel.title,
        novel.series,
        novel.status,
        novel.summary,
        novel.body,
        novel.tags.join(" ")
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(keyword)) {
        return false;
      }
    }
    return true;
  });
}

function refreshFilterOptions() {
  const seriesSelect = document.getElementById("filter-series");
  const tagSelect = document.getElementById("filter-tag");
  const currentSeries = seriesSelect.value;
  const currentTag = tagSelect.value;

  const seriesSet = new Set(novels.map((n) => n.series || "未分類シリーズ"));
  const tagSet = new Set(novels.flatMap((n) => n.tags));

  seriesSelect.innerHTML = `<option value="">すべてのシリーズ</option>`;
  Array.from(seriesSet).forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s;
    opt.textContent = s;
    seriesSelect.appendChild(opt);
  });
  if (Array.from(seriesSet).includes(currentSeries)) {
    seriesSelect.value = currentSeries;
  }

  tagSelect.innerHTML = `<option value="">すべてのタグ</option>`;
  Array.from(tagSet).sort().forEach((t) => {
    const opt = document.createElement("option");
    opt.value = t;
    opt.textContent = `#${t}`;
    tagSelect.appendChild(opt);
  });
  if (Array.from(tagSet).includes(currentTag)) {
    tagSelect.value = currentTag;
  }
}

function updateViewModeButtons() {
  const seriesBtn = document.getElementById("view-series-btn");
  const flatBtn = document.getElementById("view-flat-btn");
  seriesBtn.classList.toggle("primary", viewMode === "series");
  flatBtn.classList.toggle("primary", viewMode === "flat");
}

function updateStatusBar(filteredCount) {
  document.getElementById("novel-count").textContent = filteredCount;
  const modeText = viewMode === "series" ? "BY SERIES" : "FLAT LIST";
  document.getElementById("status-text").textContent =
    `NOVELS: ${novels.length} (SHOW: ${filteredCount}) | VIEW: ${modeText}`;
}

function createNovelItemElement(novel) {
  const div = document.createElement("div");
  div.className = "novel-item" + (novel.id === selectedNovelId ? " selected" : "");
  const tagsHtml = novel.tags.map((t) => `<span class="mini-tag">#${escapeHtml(t)}</span>`).join("");
  div.innerHTML = `
    <div><strong>${escapeHtml(novel.title)}</strong></div>
    <div class="novel-item-meta">${escapeHtml(novel.series || "未分類シリーズ")} / ${escapeHtml(novel.status || "未設定")}</div>
    ${tagsHtml ? `<div class="novel-item-tags">${tagsHtml}</div>` : ""}
  `;
  div.addEventListener("click", () => {
    selectNovelById(novel.id);
  });
  return div;
}

function selectNovelById(id) {
  selectedNovelId = id;
  renderNovelList();
  renderNovelReader();
}

function renderNovelList() {
  const listEl = document.getElementById("novel-list");
  const filtered = getFilteredNovels();
  listEl.innerHTML = "";

  if (filtered.length === 0) {
    listEl.innerHTML = `<div style="padding:12px; font-size:12px;">条件に合う小説が見つかりませんでした。</div>`;
    updateStatusBar(0);
    return;
  }

  if (!filtered.some((n) => n.id === selectedNovelId)) {
    selectedNovelId = filtered[0].id;
  }

  if (viewMode === "series") {
    const grouped = new Map();
    filtered.forEach((novel) => {
      const key = novel.series || "未分類シリーズ";
      if (!grouped.has(key)) grouped.set(key, []);
      grouped.get(key).push(novel);
    });

    grouped.forEach((items, seriesName) => {
      const groupHeader = document.createElement("div");
      groupHeader.className = "series-group-title";
      groupHeader.textContent = `■ ${seriesName} (${items.length})`;
      listEl.appendChild(groupHeader);

      items.forEach((novel) => {
        listEl.appendChild(createNovelItemElement(novel));
      });
    });
  } else {
    filtered.forEach((novel) => {
      listEl.appendChild(createNovelItemElement(novel));
    });
  }

  updateViewModeButtons();
  updateStatusBar(filtered.length);
}

function renderNovelReader() {
  const readerEl = document.getElementById("novel-reader");
  const novel = novels.find((n) => n.id === selectedNovelId);

  if (!novel) {
    readerEl.innerHTML = `<p class="placeholder-msg">左の一覧から小説を選択してください。</p>`;
    return;
  }

  const tagsHtml = novel.tags
    .map((t) => `<span class="tag-badge" style="cursor:pointer;" data-filter-tag="${escapeAttr(t)}">#${escapeHtml(t)}</span>`)
    .join("");

  readerEl.innerHTML = `
    <div class="reader-header">
      <h2 class="reader-title">${escapeHtml(novel.title)}</h2>
      <div class="reader-meta">
        シリーズ: ${escapeHtml(novel.series || "未分類シリーズ")} ｜ 状態: ${escapeHtml(novel.status || "なし")}
      </div>
      ${tagsHtml ? `<div class="reader-tags">${tagsHtml}</div>` : ""}
      ${novel.summary ? `<p class="reader-summary">${escapeHtml(novel.summary)}</p>` : ""}
    </div>
    <div class="reader-body">${escapeHtml(novel.body)}</div>
    <div class="reader-controls">
      <button type="button" class="retro-btn" id="edit-novel-btn">この作品を編集</button>
      <button type="button" class="retro-btn danger" id="delete-novel-btn">削除</button>
    </div>
  `;

  readerEl.querySelectorAll("[data-filter-tag]").forEach((badge) => {
    badge.addEventListener("click", () => {
      document.getElementById("filter-tag").value = badge.dataset.filterTag;
      renderNovelList();
      renderNovelReader();
    });
  });

  document.getElementById("edit-novel-btn").addEventListener("click", () => openEditor(novel));
  document.getElementById("delete-novel-btn").addEventListener("click", () => {
    if (!confirm(`「${novel.title}」を削除しますか？`)) return;
    novels = novels.filter((n) => n.id !== novel.id);
    selectedNovelId = novels[0] ? novels[0].id : null;
    saveNovels();
    refreshFilterOptions();
    renderNovelList();
    renderNovelReader();
  });
}

function runDiagnosis() {
  const mood = document.getElementById("diag-mood").value;
  const pace = document.getElementById("diag-pace").value;
  const theme = document.getElementById("diag-theme").value;
  const criteria = [mood, pace, theme].filter((v) => v !== "any");

  const scored = novels
    .map((novel) => {
      let score = 0;
      const matched = [];
      criteria.forEach((c) => {
        if (novel.tags.includes(c)) {
          score += 2;
          matched.push(c);
        } else if (
          (novel.summary + " " + novel.body).toLowerCase().includes(c.toLowerCase())
        ) {
          score += 1;
          matched.push(c);
        }
      });
      return { novel, score, matched };
    })
    .sort((a, b) => b.score - a.score);

  const resultsEl = document.getElementById("diag-results");
  const topThree = scored.slice(0, 3);

  resultsEl.innerHTML = topThree
    .map(({ novel, score, matched }, idx) => {
      const reason =
        criteria.length === 0
          ? "今日の気分におすすめ"
          : matched.length > 0
            ? `一致要素: ${matched.join(" / ")} (スコア: ${score})`
            : "別の雰囲気も試したいときにおすすめ";
      return `
        <div class="diag-card">
          <div>
            <strong>#${idx + 1} ${escapeHtml(novel.title)}</strong>
            <div style="font-size:11px; color:#444444;">${escapeHtml(novel.series)} ｜ ${escapeHtml(reason)}</div>
            <div style="font-size:12px; margin-top:2px;">${escapeHtml(novel.summary || "")}</div>
          </div>
          <button type="button" class="retro-btn primary diag-open-btn" data-novel-id="${escapeAttr(novel.id)}">
            この小説を読む
          </button>
        </div>
      `;
    })
    .join("");

  resultsEl.querySelectorAll(".diag-open-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectNovelById(btn.dataset.novelId);
    });
  });
}

function openEditor(novel = null) {
  const form = document.getElementById("novel-form");
  form.classList.remove("hidden");

  if (novel) {
    document.getElementById("form-title").textContent = "小説の編集";
    document.getElementById("novel-id").value = novel.id;
    document.getElementById("novel-title").value = novel.title;
    document.getElementById("novel-series").value = novel.series || "";
    document.getElementById("novel-status").value = novel.status || "";
    document.getElementById("novel-tags").value = (novel.tags || []).join(", ");
    document.getElementById("novel-summary").value = novel.summary || "";
    document.getElementById("novel-body").value = novel.body;
  } else {
    document.getElementById("form-title").textContent = "新規小説の登録";
    document.getElementById("novel-id").value = "";
    form.reset();
  }
  document.getElementById("novel-title").focus();
}

function closeEditor() {
  document.getElementById("novel-form").classList.add("hidden");
  document.getElementById("novel-form").reset();
  document.getElementById("novel-id").value = "";
}

function renderIllustrations() {
  const grid = document.getElementById("art-grid");
  grid.innerHTML = ILLUSTRATIONS.map((art) => `
    <div class="art-card">
      ${
        art.imageUrl
          ? `<img class="art-thumb" src="${escapeAttr(art.imageUrl)}" alt="${escapeAttr(art.title)}" />`
          : `<div class="art-placeholder">NO IMAGE SET<br/>[ILLUSTRATIONS配列にURLを設定]</div>`
      }
      <span class="tag-badge">${escapeHtml(art.tag)}</span>
      <h3>${escapeHtml(art.title)}</h3>
      <p>${escapeHtml(art.note)}</p>
    </div>
  `).join("");
}

function renderCharacters() {
  const grid = document.getElementById("character-grid");
  grid.innerHTML = CHARACTERS.map((c) => `
    <div class="info-card">
      <span class="tag-badge">${escapeHtml(c.role)}</span>
      <h3>${escapeHtml(c.name)}</h3>
      <p>${escapeHtml(c.profile)}</p>
    </div>
  `).join("");
}

function renderSeries() {
  const list = document.getElementById("series-list");
  list.innerHTML = SERIES_DATA.map((s) => `
    <div class="info-card">
      <span class="tag-badge">${escapeHtml(s.order)}</span>
      <h3>${escapeHtml(s.title)}</h3>
      <p>${escapeHtml(s.desc)}</p>
    </div>
  `).join("");
}

function renderWorld() {
  const list = document.getElementById("world-list");
  list.innerHTML = WORLD_DATA.map((w) => `
    <div class="info-card">
      <span class="tag-badge">${escapeHtml(w.category)}</span>
      <h3>${escapeHtml(w.term)}</h3>
      <p>${escapeHtml(w.desc)}</p>
    </div>
  `).join("");
}

function initTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      buttons.forEach((b) => b.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`tab-${target}`).classList.add("active");
    });
  });
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeAttr(str) {
  return escapeHtml(str).replaceAll("'", "&#39;");
}

function initApp() {
  novels = loadNovels();
  selectedNovelId = novels[0] ? novels[0].id : null;

  initTabs();
  refreshFilterOptions();
  renderNovelList();
  renderNovelReader();
  renderIllustrations();
  renderCharacters();
  renderSeries();
  renderWorld();

  // 診断パネル開閉・実行
  document.getElementById("toggle-diag-btn").addEventListener("click", () => {
    const box = document.getElementById("diagnosis-box");
    box.classList.toggle("hidden");
    if (!box.classList.contains("hidden")) {
      runDiagnosis();
    }
  });
  document.getElementById("close-diag-btn").addEventListener("click", () => {
    document.getElementById("diagnosis-box").classList.add("hidden");
  });
  document.getElementById("run-diag-btn").addEventListener("click", runDiagnosis);

  // フォーム開閉・保存
  document.getElementById("toggle-editor-btn").addEventListener("click", () => openEditor(null));
  document.getElementById("cancel-edit-btn").addEventListener("click", closeEditor);

  document.getElementById("novel-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const idInput = document.getElementById("novel-id").value;
    const payload = {
      id: idInput || "n_" + Date.now(),
      title: document.getElementById("novel-title").value.trim(),
      series: document.getElementById("novel-series").value.trim() || "未分類シリーズ",
      status: document.getElementById("novel-status").value.trim(),
      tags: normalizeTags(document.getElementById("novel-tags").value),
      summary: document.getElementById("novel-summary").value.trim(),
      body: document.getElementById("novel-body").value
    };

    if (idInput) {
      novels = novels.map((n) => (n.id === idInput ? payload : n));
    } else {
      novels.push(payload);
    }

    selectedNovelId = payload.id;
    saveNovels();
    refreshFilterOptions();
    renderNovelList();
    renderNovelReader();
    closeEditor();
  });

  // 検索・絞り込み・表示切替
  document.getElementById("search-keyword").addEventListener("input", () => {
    renderNovelList();
    renderNovelReader();
  });
  document.getElementById("filter-series").addEventListener("change", () => {
    renderNovelList();
    renderNovelReader();
  });
  document.getElementById("filter-tag").addEventListener("change", () => {
    renderNovelList();
    renderNovelReader();
  });

  document.getElementById("view-series-btn").addEventListener("click", () => {
    viewMode = "series";
    renderNovelList();
  });
  document.getElementById("view-flat-btn").addEventListener("click", () => {
    viewMode = "flat";
    renderNovelList();
  });

  document.getElementById("clear-filter-btn").addEventListener("click", () => {
    document.getElementById("search-keyword").value = "";
    document.getElementById("filter-series").value = "";
    document.getElementById("filter-tag").value = "";
    renderNovelList();
    renderNovelReader();
  });

  // JSON書き出し・リセット
  document.getElementById("export-json-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(novels, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "novels_backup.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("reset-demo-btn").addEventListener("click", () => {
    if (!confirm("小説データを初期サンプル6作品に戻しますか？")) return;
    localStorage.removeItem(STORAGE_KEY);
    novels = cloneInitialNovels();
    selectedNovelId = novels[0] ? novels[0].id : null;
    saveNovels();
    refreshFilterOptions();
    renderNovelList();
    renderNovelReader();
  });
}

initApp();
