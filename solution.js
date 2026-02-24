

// 1. Початкове виведення інструкції в консоль
console.log("%c--- Інструкція з використання функції triangle() ---", "color: #3498db; font-weight: bold; font-size: 12px;");
console.log("Доступні типи аргументів: 'leg', 'hypotenuse', 'adjacent angle', 'opposite angle', 'angle'.");
console.log("Також підтримується комбінація двох катетів: 'leg' та 'leg'.");
console.log("Приклад виклику: triangle(3, 'leg', 4, 'leg');");

const triangle = (val1, type1, val2, type2) => {
    // Список дозволених типів
    const VALID_TYPES = ["leg", "hypotenuse", "adjacent angle", "opposite angle", "angle"];
    
    // Перевірка на коректність введених типів
    if (!VALID_TYPES.includes(type1) || !VALID_TYPES.includes(type2)) {
        console.log("%cПомилка: Неправильний тип аргумента. Перечитайте інструкцію.", "color: orange;");
        return "failed";
    }

    // Перевірка на від'ємні або нульові значення 
    if (val1 <= 0 || val2 <= 0) {
        console.log("Zero or negative input");
        return "Zero or negative input";
    }

    // НОВЕ: Перевірка на гранично малі значення (щоб уникнути помилок ділення)
    if (val1 < 0.00001 || val2 < 0.00001) {
        console.log("Values are too small. Minimum allowed value is 0.00001");
        return "failed";
    }

    // НОВЕ: Перевірка на гранично великі значення (щоб уникнути Infinity)
    if (val1 > 1e150 || val2 > 1e150) {
        console.log("Values are too large. Maximum allowed value is 1e150");
        return "failed";
    }

    // Допоміжні функції для роботи з кутами (Math оперує радіанами)
    const toRad = (deg) => deg * (Math.PI / 180);
    const toDeg = (rad) => rad * (180 / Math.PI);

    let a, b, c, alpha, beta;

    try {
        // НОВЕ: Сценарій 5: Два катети (виносимо окремо через однакові назви типів)
        if (type1 === "leg" && type2 === "leg") {
            a = val1;
            b = val2;
            c = Math.sqrt(a * a + b * b);
            alpha = toDeg(Math.atan(a / b));
            beta = 90 - alpha;
        } 
        else {
            // Для інших випадків створюємо карту вхідних даних для гнучкості порядку
            const data = { [type1]: val1, [type2]: val2 };

            // Сценарій 1: Катет і Гіпотенуза
            if (data.leg && data.hypotenuse) {
                a = data.leg;
                c = data.hypotenuse;
                if (a >= c) throw new Error("Катет не може бути більшим за гіпотенузу або дорівнювати їй!");
                b = Math.sqrt(c * c - a * a); 
                alpha = toDeg(Math.asin(a / c));
                beta = 90 - alpha;
            } 
            // Сценарій 2: Катет і Прилеглий кут
            else if (data.leg && data["adjacent angle"]) {
                a = data.leg;
                beta = data["adjacent angle"];
                if (beta >= 90) throw new Error("Кут має бути гострим (менше 90 градусів)!");
                c = a / Math.cos(toRad(beta));
                b = Math.sqrt(c * c - a * a);
                alpha = 90 - beta;
            }
            // Сценарій 3: Катет і Протилежний кут
            else if (data.leg && data["opposite angle"]) {
                a = data.leg;
                alpha = data["opposite angle"];
                if (alpha >= 90) throw new Error("Кут має бути гострим (менше 90 градусів)!");
                c = a / Math.sin(toRad(alpha));
                b = Math.sqrt(c * c - a * a);
                beta = 90 - alpha;
            }
            // Сценарій 4: Гіпотенуза і Кут
            else if (data.hypotenuse && data.angle) {
                c = data.hypotenuse;
                alpha = data.angle;
                if (alpha >= 90) throw new Error("Кут має бути гострим (менше 90 градусів)!");
                a = c * Math.sin(toRad(alpha));
                b = Math.sqrt(c * c - a * a);
                beta = 90 - alpha;
            }
            else {
                console.log("Помилка: Несумісна пара типів."); 
                return "failed";
            }
        }

        // Виведення результатів за класичними позначеннями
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
