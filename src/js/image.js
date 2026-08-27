// メイン画像
const mainImage = document.querySelector('.article__image img');

// サムネイル
const thumbnails = document.querySelectorAll('.article__list li');

thumbnails.forEach((thumbnail) => {
    thumbnail.addEventListener('click', () => {
        const img = thumbnail.querySelector('img');

        // srcを取得してメイン画像に反映
        mainImage.src = img.src;

        // altも合わせて変更したい場合
        mainImage.alt = img.alt;

        // 選択状態を切り替え
        thumbnails.forEach((item) => item.classList.remove('is-active'));
        thumbnail.classList.add('is-active');
    });
});