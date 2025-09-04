// Будет выполнено на всех страницах infourok.ru
console.log("ОК");

// Функция для поиска и обработки заголовка
function findAndProcessTitle() {
    const titleElement = document.querySelector('h1.material__title.material__title--desktop');
    if (titleElement) {
        const title = titleElement.textContent.trim();
        console.log('Найден заголовок:', title);
        
        // Кодируем заголовок
        const codeTitle = encodeURIComponent(title).replace(/\(/g, '%28').replace(/\)/g, '%29');
        console.log('Закодированный заголовок:', codeTitle);
        
        // Сохраняем заголовки для доступа из popup
        window.pageTitle = title;
        window.codeTitle = codeTitle;
        
        return {title: title, codeTitle: codeTitle};
    }
    return null;
}

// Функция для поиска изображения и извлечения UUID
function findAndExtractUUID() {
    const images = document.querySelectorAll('img[src*="documents.infourok.ru"]');
    for (const img of images) {
        const src = img.src;
        // Ищем UUID в пути (формат: /uuid/число/slide_XX.jpg)
        const uuidMatch = src.match(/documents\.infourok\.ru\/([a-f0-9\-]{36})\//);
        if (uuidMatch) {
            const uuid = uuidMatch[1];
            console.log('Найден UUID:', uuid);
            
            // Сохраняем UUID для доступа из popup
            window.documentUUID = uuid;
            
            return uuid;
        }
    }
    return null;
}

// Запускаем поиск заголовка при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    findAndProcessTitle();
    findAndExtractUUID();
});

// Также запускаем через небольшую задержку на случай динамической загрузки
setTimeout(function() {
    findAndProcessTitle();
    findAndExtractUUID();
}, 1000);

// Слушатель для сообщений от popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getTitle') {
        const title = findAndProcessTitle();
        sendResponse({title: title});
    } else if (request.action === 'getUUID') {
        const uuid = findAndExtractUUID();
        sendResponse({uuid: uuid});
    } else if (request.action === 'getData') {
        const title = findAndProcessTitle();
        const uuid = findAndExtractUUID();
        sendResponse({title: title, uuid: uuid});
    }
});