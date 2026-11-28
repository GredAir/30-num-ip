var titleText = 'Привет, мой друг! Добро пожаловать на сайт группы отелей Selly Hotels!';

var promoTitle = document.getElementById('promoTitle'); // получаем заголовок страницы
promoTitle.innerText = titleText;                       // заменяем текст в заголовке
var showAllFeedbacksBtn = document.getElementById('showAllFeedbacks'); // получаем кнопку
var hiddenFeedbacks = document.getElementById('hiddenFeedbacks'); // получаем скрытый блок

showAllFeedbacksBtn.addEventListener('click', function() {
    hiddenFeedbacks.classList.remove('hidden'); // убираем скрытие

    setTimeout(function() {
        hiddenFeedbacks.classList.add('visible'); // запускаем анимацию
    }, 10);

    showAllFeedbacksBtn.style.display = 'none'; // прячем кнопку
});