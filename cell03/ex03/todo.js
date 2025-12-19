/*RESUMO RAPIDO*/
/* !!! Criar Item (todo) */
/* newBtn click -> createTodo -> saveTodos -> setCookie */
/* saved - getCookie -> createTodo -> saveTodos -> setCookie */

/* !!! Remover Item (todo) */
/* dentro do createTodo! -> todo click -> remove e saveTodos -> setCookie */ 


const list = document.getElementById("ft_list");
const newBtn = document.getElementById("new");


/* COOKIE FUNCTIONS */

/*salvar o cookie no navegador*/
function setCookie(name, value) {
    document.cookie = name + "=" + encodeURIComponent(value) + "; path=/";
}

/*recuperar o cookie para mostrar*/
function getCookie(name) {
    const cookies = document.cookie.split("; ");
    for (let c of cookies) {
        const parts = c.split("=");
        if (parts[0] === name)
            return decodeURIComponent(parts[1]);
    }
    return null;
}


/* TO DO FUNCTIONS */

function saveTodos() {
    const todos = []; /*o que de fato está no Storage*/
    const items = list.children; /*pega os children que estao no obj list*/

    for (let i = 0; i < items.length; i++) {
        todos.push(items[i].textContent);
    }

    setCookie("todos", JSON.stringify(todos)); /*transforma em string*/
}

/*criar a chamar o saveTodos (que chama o setCookie)*/
function createTodo(text) {
    const todo = document.createElement("div");
    todo.textContent = text;

    todo.addEventListener("click", function () {
        if (confirm("Do you want to remove this TO DO?")) {
            list.removeChild(todo);
            saveTodos();
        }
    });

    // Inserir no TOPO da lista
    list.prepend(todo);
    saveTodos();
}

/* EVENTS */ 

newBtn.addEventListener("click", function () {
    const text = prompt("New TO DO:");

    if (text && text.trim() !== "") {
        createTodo(text);
    }
});


/* LOAD FROM COOKIE */

const saved = getCookie("todos");

if (saved) {
    const todos = JSON.parse(saved);

    for (let i = todos.length - 1; i >= 0; i--) {
        createTodo(todos[i]);
    }
}

