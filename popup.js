document.addEventListener('DOMContentLoaded', function() {
    const downloadPptxBtn = document.getElementById('downloadPptxBtn');
    const downloadPptBtn = document.getElementById('downloadPptBtn');
    let pageTitle = '';
    let codeTitle = '';
    let documentUUID = '';
    let downloadUrlPptx = '';
    let downloadUrlPpt = '';
    
    // Получаем данные страницы от content script
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        chrome.tabs.sendMessage(tabs[0].id, {action: 'getData'}, function(response) {
            if (response) {
                if (response.title) {
                    if (typeof response.title === 'object') {
                        pageTitle = response.title.title;
                        codeTitle = response.title.codeTitle;
                    } else {
                        pageTitle = response.title;
                    }
                    console.log('Получен заголовок в popup:', pageTitle);
                    console.log('Получен закодированный заголовок в popup:', codeTitle);
                }
                if (response.uuid) {
                    documentUUID = response.uuid;
                    console.log('Получен UUID в popup:', documentUUID);
                }
                
                // Создаем ссылки для скачивания
                if (documentUUID && codeTitle) {
                    downloadUrlPptx = `https://documents.infourok.ru/${documentUUID}/${codeTitle}.pptx`;
                    downloadUrlPpt = `https://documents.infourok.ru/${documentUUID}/${codeTitle}.ppt`;
                    console.log('Создана ссылка PPTX:', downloadUrlPptx);
                    console.log('Создана ссылка PPT:', downloadUrlPpt);
                }
            }
        });
    });
    
    downloadPptxBtn.addEventListener('click', function() {
        if (downloadUrlPptx) {
            console.log('Открываем ссылку PPTX:', downloadUrlPptx);
            window.open(downloadUrlPptx, '_blank');
        } else {
            alert('Не удалось найти данные для создания ссылки скачивания PPTX');
        }
    });
    
    downloadPptBtn.addEventListener('click', function() {
        if (downloadUrlPpt) {
            console.log('Открываем ссылку PPT:', downloadUrlPpt);
            window.open(downloadUrlPpt, '_blank');
        } else {
            alert('Не удалось найти данные для создания ссылки скачивания PPT');
        }
    });
});
