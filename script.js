//полная загрузка хтмл, прежде чем запускается сама функция
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
} else {
    init()
}

function init() {
    const data = {
        name: 'Каталог товаров',
        hasChildren: true,
        items: [
            {
                name: 'Мойки',
                hasChildren: true,
                //массив описывающий вложенные папки
                items: [
                    {
                        name: 'Ulgran',
                        hasChildren: true,
                        items: [
                            { name: 'Smt', hasChildren: false, items: [] },
                            { name: 'Smt', hasChildren: false, items: [] }
                        ]
                    },
                    { name: 'Vigro Mramor', hasChildren: false, items: [] },
                    {
                        name: 'Handmade',
                        hasChildren: true,
                        items: [
                            { name: 'Smt', hasChildren: false, items: [] },
                            { name: 'Smt', hasChildren: false, items: [] },
                            { name: 'Vigro Glass', hasChildren: false, items: [] }
                        ]
                    }
                ]
            },
            {
                name: 'Фильтры',
                hasChildren: true,
                items: [
                    {
                        name: 'Ulgran',
                        hasChildren: true,
                        items: [
                            { name: 'Smt', hasChildren: false, items: [] },
                            { name: 'Smt', hasChildren: false, items: [] }
                        ]
                    },
                    { name: 'Vigro Mramor', hasChildren: false, items: [] }
                ]
            }
        ]
    }
    //создание экзмепляра класса ListItems, который будет отвечать за отрисовку списка и обработку кликов по стрелкам
    const items = new ListItems(document.getElementById('list-items'), data)
    //запуск отрисовки хтмл 
    items.render()
    //запуск обработки кликов
    items.init()

    function ListItems(el, data) {
        this.el = el; //список, в который будет вставлять хтмл код
        this.data = data;//данные для отрисовки списка
        //метод, который будет обрабатывать клики по стрелкам
        this.init = function () {
            //обработчик клика по стрелке
            this.el.addEventListener('click', (event) => {
                //ищет ближайший элемент с атрибутом data-open, начиная с элемента, по котору кликнули
                //если такой элемент найден, то вовзращает его, если нет, то возвращает null
                const arrow = event.target.closest('[data-open]');
                //если стрелка найдена(нажата), то ищем родителя, у которого есть атрибут data-parent и вызываем метод toggleItems
                //то есть папку, которой принадлежит нажатая стрелка
                if (arrow) {
                    const parent = arrow.closest('[data-parent]');
                    //метод toggleItems будет открывать или закрывать вложенные элементы
                    this.toggleItems(parent);
                }
            });
        }
        //метод, который отвечает за отображения списка, он вызывает метод renderParent,
        //который передает ему данные каталога и возвращает хтмл код, который вставляется в элемент this.el 
        //с помощью метода insertAdjacentHTML 
        this.render = function () {
            this.el.insertAdjacentHTML('beforeend', this.renderParent(this.data))
        }
        //метод, который отвечает за отрисовку элементов, которые имеют вложенные элементы
        //он рекурсивно вызывает сам себя, пока не дойдет до элементов, у которых нет вложенных элементов
        this.renderParent = function (data) {
            //переменная, в которую будет записываться хтмл код для вложенных элементов
            let html = '';

            for (let i = 0; i < data.items.length; i++) {
                const item = data.items[i];
                //если у элемента есть вложенные элементы, то вызываем метод renderParent, который вернет хтмл код для вложенных элементов
                if (item.hasChildren) {
                    html += this.renderParent(item); 
                } else {
                    //если нет вложенных элементов, то вызываем метод renderChildren
                    html += this.renderChildren(item); 
                }
            }

            return `
                <div class="list-item list-item_open" data-parent>
                    <div class="list-item__inner">
                        <img class="list-item__arrow" src="img/chevron-down.png" alt="chevron-down" data-open>
                        <img class="list-item__folder" src="img/folder.png" alt="folder">
                        <span>${data.name}</span>
                    </div>
                    <div class="list-item__items">
                        ${html}
                    </div>
                </div>
            `;
        }

        this.renderChildren = function (data) {
            return `
                <div class="list-item">
                    <div class="list-item__inner">
                        <img class="list-item__folder" src="img/folder.png" alt="folder">
                        <span>${data.name}</span>
                    </div>
                </div>
            `;
        }
        //метод, который отвечает за открытие и закрытие вложенных элементов
        this.toggleItems = function (parent) {
            parent.classList.toggle('list-item_open')
        }
    }
}