import * as data from "../helpers/default_data.json"
import * as main_page from "../locators/main_page.json"
import * as recovery_password_page from "../locators/recovery_password_page.json"
import * as result_page from "../locators/result_page.json"

describe('Auth example', function () {

    beforeEach('Pretest', function () {
        cy.visit('/'); // Зайти на сайт
        cy.get(main_page.email).should('be.visible'); // Есть кнопка "Логин"
        cy.get(main_page.password).should('be.visible'); // Есть кнопка "Пароль"
        cy.get(main_page.login_button).should('be.visible'); // Есть кнопка "Войти"
        cy.get(main_page.fogot_pass_btn).should('have.css', 'color', 'rgb(0, 85, 152)'); //Есть кнопка "Забыл пароль" и у нее указанный цвет
        cy.get(main_page.footer).contains('qa.studio');
        cy.get(main_page.footer).should('be.visible');
    });

    afterEach('Posttest', function () {
        cy.get(result_page.close).should('be.visible'); // Есть кнопка выхода и она видна
    });

    it('Открыть сайт, ввести логин/пароль', function () {
        cy.get(main_page.email).type(data.login); // Найти поле "Логин" и ввесть верный логин 
        cy.get(main_page.password).type(data.password); // Найти поле "Пароль" и ввести верный пароль
        cy.get(main_page.login_button).click(); // Нажать на кнопку "Войти"
        cy.get(result_page.title).contains("Авторизация прошла успешно"); // Проверка есть ли сообщение об удачном входе
        cy.get(result_page.title).should('be.visible');
     })

    it('Открыть сайт, ввести верный логин и неверный пароль', function () {
        cy.get(main_page.email).type(data.login); // Найти поле "Логин" и ввести верный логин 
        cy.get(main_page.password).type('fdgasd12sa.'); // Найти поле "Пароль" и ввести неверный пароль
        cy.get(main_page.login_button).click(); // Нажать на кнопку "Войти"
        cy.get(result_page.title).contains("Такого логина или пароля нет"); // Проверка есть ли сообщение об удачном входе
        cy.get(result_page.title).should('be.visible');
     }) 

    it('Открыть сайт, ввести неверный логин и верный пароль', function () {
        cy.get(main_page.email).type('german1@dolnikov.ru'); // Найти поле "Логин" и ввести неверный логин 
        cy.get(main_page.password).type(data.password); // Найти поле "Пароль" и ввести верный пароль
        cy.get(main_page.login_button).click(); // Нажать на кнопку "Войти"
        cy.get(result_page.title).contains("Такого логина или пароля нет"); // Проверка есть ли сообщение об удачном входе
        cy.get(result_page.title).should('be.visible');
     }) 

     it('Открыть сайт, ввести невалидный логин и верный пароль', function () {
        cy.get(main_page.email).type('germandolnikov.ru'); // Найти поле "Логин" и ввести невалидный логин без @ 
        cy.get(main_page.password).type(data.password); // Найти поле "Пароль" и ввести верный пароль
        cy.get(main_page.login_button).click(); // Нажать на кнопку "Войти"
        cy.get(result_page.title).contains("Нужно исправить проблему валидации"); // Проверка есть ли сообщение об удачном входе
        cy.get(result_page.title).should('be.visible');
     })

    it('Проверка восстановления пароля, ввод верной почты', function () {
        cy.get(main_page.fogot_pass_btn).click(); // Нажимаем "Забыл пароль"
        cy.get(recovery_password_page.title).contains("Восстановите пароль"); // Есть ли сообщение о восстановлении пароля
        cy.get(recovery_password_page.email).type(data.login); //Вводим верную почту (логин)
        cy.get(recovery_password_page.send_button).click(); // Нажимаем "Отправить код"
        cy.get(result_page.title).contains('Успешно отправили пароль на e-mail'); // Есть ли сообщение, что пароль отправлен на почту?
     })
     
    it('Проверка восстановления пароля, отправка без ввода почты', function () {
        cy.get(main_page.fogot_pass_btn).click(); // Нажимаем "Забыл пароль"
        cy.get(recovery_password_page.title).contains("Восстановите пароль"); // Есть ли сообщение о восстановлении пароля
        cy.get(recovery_password_page.send_button).click(); // Нажимаем "Отправить код"
        cy.get(result_page.title).contains('Нужно исправить проблему валидации'); // Есть ли сообщение, что пароль отправлен на почту?
     })

})

//  1. Найти поле "логин" 
//  2. Ввести верный логин
//  3. Найти поле "пароль"
//  4. Ввести верный пароль
//  5. Нажать кнопку "войти"
//  6. Проверить, что авторизация прошла успешно 