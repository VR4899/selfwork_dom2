 // Selezione elementi
        let titleInput = document.getElementById('titleInput');
        let textInput = document.getElementById('textInput');
        let createBtn = document.getElementById('createBtn');
        let articlesContainer = document.getElementById('articlesContainer');

        function createArticle() {
            let title = titleInput.value.trim();
            let text = textInput.value.trim();

            if (!title || !text) {
                alert('Titolo e paragrafo non possono essere vuoti!');
                return;
            }

            let date = new Date();
            let formatDate = date.toLocaleDateString();

            let article = document.createElement('article');
            let h2 = document.createElement('h2');
            h2.textContent = title;

            let p = document.createElement('p');
            p.textContent = text;

            let spanDate = document.createElement('span');
            spanDate.textContent = `Pubblicato il: ${formatDate}`;
            spanDate.classList.add('date');

            article.append(h2, spanDate, p);
            articlesContainer.appendChild(article);

            titleInput.value = '';
            textInput.value = '';
        }

        createBtn.addEventListener('click', createArticle);