/**
 * Лабораторна робота №1: Розв'язання прямокутного трикутника
 * Автор: Софія3
 */

// 1. Початкове виведення інструкції в консоль [cite: 18]
console.log("%c--- Інструкція з використання функції triangle() ---", "color: #3498db; font-weight: bold; font-size: 12px;");
console.log("Доступні типи аргументів: 'leg', 'hypotenuse', 'adjacent angle', 'opposite angle', 'angle'[cite: 19, 21].");
console.log("Приклад виклику: triangle(7, 'leg', 18, 'hypotenuse'); [cite: 25]");

const triangle = (val1, type1, val2, type2) => {
    // Список дозволених типів [cite: 21]
    const VALID_TYPES = ["leg", "hypotenuse", "adjacent angle", "opposite angle", "angle"];
    
    // Перевірка на коректність введених типів [cite: 29]
    if (!VALID_TYPES.includes(type1) || !VALID_TYPES.includes(type2)) {
        console.log("%cПомилка: Неправильний тип аргумента. Перечитайте інструкцію.", "color: orange;");
        return "failed";
    }

    // Перевірка на від'ємні або нульові значення 
    if (val1 <= 0 || val2 <= 0) {
        console.log("Zero or negative input");
        return "Zero or negative input";
    }

    // Допоміжні функції для роботи з кутами (Math оперує радіанами) [cite: 12, 27]
    const toRad = (deg) => deg * (Math.PI / 180);
    const toDeg = (rad) => rad * (180 / Math.PI);

    let a, b, c, alpha, beta;
    
    // Створюємо карту вхідних даних для гнучкості порядку [cite: 24]
    const data = { [type1]: val1, [type2]: val2 };

    try {
        // Сценарій 1: Катет і Гіпотенуза [cite: 21, 25]
        if (data.leg && data.hypotenuse) {
            a = data.leg;
            c = data.hypotenuse;
            if (a >= c) throw new Error("Катет не може бути більшим за гіпотенузу!");
            b = Math.sqrt(Math.pow(c, 2) - Math.pow(a, 2)); 
            alpha = toDeg(Math.asin(a / c));
            beta = 90 - alpha;
        } 
        // Сценарій 2: Катет і Прилеглий кут [cite: 21]
        else if (data.leg && data["adjacent angle"]) {
            a = data.leg;
            beta = data["adjacent angle"];
            if (beta >= 90) throw new Error("Кут має бути гострим!");
            c = a / Math.cos(toRad(beta));
            b = Math.sqrt(c * c - a * a);
            alpha = 90 - beta;
        }
        // Сценарій 3: Катет і Протилежний кут [cite: 21, 32]
        else if (data.leg && data["opposite angle"]) {
            a = data.leg;
            alpha = data["opposite angle"];
            if (alpha >= 90) throw new Error("Кут має бути гострим!");
            c = a / Math.sin(toRad(alpha));
            b = Math.sqrt(c * c - a * a);
            beta = 90 - alpha;
        }
        // Сценарій 4: Гіпотенуза і Кут [cite: 21, 32]
        else if (data.hypotenuse && data.angle) {
            c = data.hypotenuse;
            alpha = data.angle;
            if (alpha >= 90) throw new Error("Кут має бути гострим!");
            a = c * Math.sin(toRad(alpha));
            b = Math.sqrt(c * c - a * a);
            beta = 90 - alpha;
        }
        else {
            console.log("Помилка: Несумісна пара типів."); 
            return "failed";
        }

        // Виведення результатів за класичними позначеннями [cite: 28]
        console.log(`a = ${a}`);
        console.log(`b = ${b}`);
        console.log(`c = ${c}`);
        console.log(`alpha = ${alpha}`);
        console.log(`beta = ${beta}`);

        return "success"; 

    } catch (error) {
        console.log(`Помилка: ${error.message}`);
        return "failed";
    }
};