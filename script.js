//  Находим элементы страницы по id 
const passwordForm = document.getElementById('passwordForm');
const passwordInput = document.getElementById('passwordInput');
const toggleBtn = document.getElementById('toggleBtn');
const strengthBar = document.getElementById('strengthBar');
const strengthLabel = document.getElementById('strengthLabel');
const errorMessage = document.getElementById('errorMessage');
const card = document.querySelector('.card');

//  1. Показ / скрытие пароля 
toggleBtn.addEventListener('click', function () {
    // Если пароль скрыт — показываем
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.setAttribute('aria-label', 'Скрыть пароль');
        toggleBtn.parentElement.classList.add('visible');
    } else {
        // Иначе — прячем обратно
        passwordInput.type = 'password';
        toggleBtn.setAttribute('aria-label', 'Показать пароль');
        toggleBtn.parentElement.classList.remove('visible');
    }
});

//  2. Проверка пароля на соответствие требованиям 
// Функция возвращает ОБЪЕКТ: какие требования выполнены
function checkPassword(password) {
    return {
        length: password.length >= 8,                 // длина от 8 символов
        upper: /[A-ZА-Я]/.test(password),            // есть заглавная буква
        digit: /[0-9]/.test(password),               // есть цифра
        special: /[^A-Za-zА-Яа-я0-9]/.test(password)  // есть спецсимвол
    };
}

//  3. Подсчёт надёжности (от 0 до 4) 
function getStrength(checks) {
    // Считаем, сколько требований выполнено
    return Object.values(checks).filter(Boolean).length;
}

//  4. Обновление индикатора и списка требований 
function updateUI() {
    const password = passwordInput.value;
    const checks = checkPassword(password);
    const strength = getStrength(checks);

    // --- Обновляем список требований (галочки) ---
    document.querySelectorAll('.requirements li').forEach(function (item) {
        const key = item.dataset.requirement; // например "length" или "digit"
        if (checks[key]) {
            item.classList.add('valid');
        } else {
            item.classList.remove('valid');
        }
    });

    // --- Настраиваем шкалу в зависимости от надёжности ---
    // Массив настроек: [ширина, цвет, текст]
    const levels = [
        { width: '10%',  color: '#ef4444', text: 'Очень слабый пароль' },
        { width: '30%',  color: '#ef4444', text: 'Слабый пароль' },
        { width: '55%',  color: '#f59e0b', text: 'Средний пароль' },
        { width: '80%',  color: '#47a42a', text: 'Хороший пароль' },
        { width: '100%', color: '#22c55e', text: 'Отличный пароль!' }
    ];

    if (password.length === 0) {
        // Поле пустое — сбрасываем индикатор
        strengthBar.style.width = '0%';
        strengthLabel.textContent = 'Надёжность пароля';
        strengthLabel.style.color = 'rgba(255,255,255,0.55)';
        return;
    }

    const level = levels[strength];
    strengthBar.style.width = level.width;
    strengthBar.style.background = level.color;
    strengthLabel.textContent = level.text;
    strengthLabel.style.color = level.color;
}

//  5. Реагируем на каждое нажатие клавиши в поле 
passwordInput.addEventListener('input', updateUI);

//  6. Обработка отправки формы 
passwordForm.addEventListener('submit', function (event) {
    event.preventDefault(); // запрещаем перезагрузку страницы

    const checks = checkPassword(passwordInput.value);
    const allValid = Object.values(checks).every(Boolean);

    if (allValid) {
        // Пароль надёжный
        errorMessage.textContent = '';
        card.classList.remove('shake');
        alert('Пароль принят! ✅');
        passwordInput.value = '';
        updateUI();
    } else {
        // Пароль слабый — показываем ошибку и трясём карточку
        errorMessage.textContent = 'Пароль не соответствует требованиям выше.';
        card.classList.add('shake');
        // Убираем класс shake, чтобы анимацию можно было повторить
        setTimeout(function () {
            card.classList.remove('shake');
        }, 450);
    }
});
