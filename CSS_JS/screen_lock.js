// 画面方向の変更を抑制する *モバイル端末でのみ有効
screen.orientation.lock("portrait-primary");

// portrait / landscape :縦/横向き
// (CSSメディアクエリの 単純な見た目の判定)

// portrait-primary / landscape-primary :端末の自然な 縦/横向き
// portrait-secondary / landscape-secondary :端末の自然な上下逆さまの 縦/横向き
// (JavaScript APIの 端末に合わせた判定 *端末によって結果が異なる場合あり)


