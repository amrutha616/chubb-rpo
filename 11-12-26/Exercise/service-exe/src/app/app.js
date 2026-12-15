import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { filter, interval, map, of, take, toArray } from 'rxjs';
import { Calculator } from './calculator';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
export class App {
    calc;
    num1 = 0;
    num2 = 0;
    result = '';
    squareInputs = [1, 2, 3, 4, 5];
    salaries = [32000, 48000, 50000, 55000, 72000];
    squaredNumbers = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "squaredNumbers" }] : /* istanbul ignore next */ []));
    filteredSalaries = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "filteredSalaries" }] : /* istanbul ignore next */ []));
    intervalNumbers = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "intervalNumbers" }] : /* istanbul ignore next */ []));
    multiplesOfFive = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "multiplesOfFive" }] : /* istanbul ignore next */ []));
    evenNumberSquares = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "evenNumberSquares" }] : /* istanbul ignore next */ []));
    intervalNumbersSubscription;
    multiplesSubscription;
    evenSquaresSubscription;
    constructor(calc) {
        this.calc = calc;
    }
    calculateSquares() {
        of(...this.squareInputs).pipe(map(number => number * number), toArray()).subscribe(values => this.squaredNumbers.set(values));
    }
    filterSalaries() {
        of(...this.salaries).pipe(filter(salary => salary > 50000), toArray()).subscribe(values => this.filteredSalaries.set(values));
    }
    generateTenNumbers() {
        this.intervalNumbers.set([]);
        this.intervalNumbersSubscription?.unsubscribe();
        this.intervalNumbersSubscription = interval(1000).pipe(take(10)).subscribe(value => {
            this.intervalNumbers.update(values => [...values, value]);
        });
    }
    generateMultiplesOfFive() {
        this.multiplesOfFive.set([]);
        this.multiplesSubscription?.unsubscribe();
        this.multiplesSubscription = interval(1000).pipe(map(value => (value + 1) * 5), take(10)).subscribe(value => {
            this.multiplesOfFive.update(values => [...values, value]);
        });
    }
    generateEvenNumberSquares() {
        this.evenNumberSquares.set([]);
        this.evenSquaresSubscription?.unsubscribe();
        this.evenSquaresSubscription = interval(1000).pipe(map(value => value + 1), filter(value => value % 2 === 0), map(value => value * value), take(5)).subscribe(value => {
            this.evenNumberSquares.update(values => [...values, value]);
        });
    }
    addition() {
        this.result = this.calc.add(this.num1, this.num2);
    }
    subtraction() {
        this.result = this.calc.sub(this.num1, this.num2);
    }
    multiplication() {
        this.result = this.calc.mul(this.num1, this.num2);
    }
    division() {
        if (this.num2 === 0) {
            this.result = 'Cannot divide by zero';
        }
        else {
            this.result = this.calc.div(this.num1, this.num2);
        }
    }
    ngOnDestroy() {
        this.intervalNumbersSubscription?.unsubscribe();
        this.multiplesSubscription?.unsubscribe();
        this.evenSquaresSubscription?.unsubscribe();
    }
    static ɵfac = function App_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || App)(i0.ɵɵdirectiveInject(Calculator)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: App, selectors: [["app-root"]], decls: 90, vars: 10, consts: [[1, "page"], [1, "page-header"], [1, "eyebrow"], ["aria-label", "RxJS exercises", 1, "exercise-grid"], [1, "exercise-card"], [1, "input-values"], [3, "click"], ["aria-labelledby", "calculator-title", 1, "calculator-card"], ["id", "calculator-title"], [1, "calculator-inputs"], ["type", "number", "placeholder", "Enter first number", "aria-label", "First number", 3, "ngModelChange", "ngModel"], ["type", "number", "placeholder", "Enter second number", "aria-label", "Second number", 3, "ngModelChange", "ngModel"], [1, "calculator-buttons"], [1, "calculator-result"]], template: function App_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "main", 0)(1, "header", 1)(2, "p", 2);
            i0.ɵɵtext(3, "RxJS practice");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "h1");
            i0.ɵɵtext(5, "Operator Exercises");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "p");
            i0.ɵɵtext(7, "Run each exercise to see how RxJS operators transform and limit streams.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(8, "section", 3)(9, "article", 4)(10, "h2");
            i0.ɵɵtext(11, "1. Square five numbers");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "p");
            i0.ɵɵtext(13, "Uses ");
            i0.ɵɵelementStart(14, "code");
            i0.ɵɵtext(15, "of()");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(16, " and ");
            i0.ɵɵelementStart(17, "code");
            i0.ɵɵtext(18, "map()");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(19, ".");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(20, "p", 5);
            i0.ɵɵtext(21);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(22, "button", 6);
            i0.ɵɵlistener("click", function App_Template_button_click_22_listener() { return ctx.calculateSquares(); });
            i0.ɵɵtext(23, "Calculate squares");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(24, "output");
            i0.ɵɵtext(25);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(26, "article", 4)(27, "h2");
            i0.ɵɵtext(28, "2. Filter salaries");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(29, "p");
            i0.ɵɵtext(30, "Shows salaries greater than \u20B950,000 using ");
            i0.ɵɵelementStart(31, "code");
            i0.ɵɵtext(32, "filter()");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(33, ".");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(34, "p", 5);
            i0.ɵɵtext(35);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(36, "button", 6);
            i0.ɵɵlistener("click", function App_Template_button_click_36_listener() { return ctx.filterSalaries(); });
            i0.ɵɵtext(37, "Filter salaries");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(38, "output");
            i0.ɵɵtext(39);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(40, "article", 4)(41, "h2");
            i0.ɵɵtext(42, "3. Generate ten numbers");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(43, "p");
            i0.ɵɵtext(44, "Uses ");
            i0.ɵɵelementStart(45, "code");
            i0.ɵɵtext(46, "interval()");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(47, " and ");
            i0.ɵɵelementStart(48, "code");
            i0.ɵɵtext(49, "take(10)");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(50, ".");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(51, "button", 6);
            i0.ɵɵlistener("click", function App_Template_button_click_51_listener() { return ctx.generateTenNumbers(); });
            i0.ɵɵtext(52, "Start interval");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(53, "output");
            i0.ɵɵtext(54);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(55, "article", 4)(56, "h2");
            i0.ɵɵtext(57, "4. Multiples of five");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(58, "p");
            i0.ɵɵtext(59, "Emits one multiple each second and stops after ten emissions.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(60, "button", 6);
            i0.ɵɵlistener("click", function App_Template_button_click_60_listener() { return ctx.generateMultiplesOfFive(); });
            i0.ɵɵtext(61, "Start multiples");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(62, "output");
            i0.ɵɵtext(63);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(64, "article", 4)(65, "h2");
            i0.ɵɵtext(66, "5. Squares of even numbers");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(67, "p");
            i0.ɵɵtext(68, "Filters out odd numbers, squares the remaining values, then takes five emissions.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(69, "button", 6);
            i0.ɵɵlistener("click", function App_Template_button_click_69_listener() { return ctx.generateEvenNumberSquares(); });
            i0.ɵɵtext(70, "Start even squares");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(71, "output");
            i0.ɵɵtext(72);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(73, "section", 7)(74, "h2", 8);
            i0.ɵɵtext(75, "Calculator");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(76, "div", 9)(77, "input", 10);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function App_Template_input_ngModelChange_77_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.num1, $event) || (ctx.num1 = $event); return $event; });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(78, "input", 11);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function App_Template_input_ngModelChange_78_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.num2, $event) || (ctx.num2 = $event); return $event; });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(79, "div", 12)(80, "button", 6);
            i0.ɵɵlistener("click", function App_Template_button_click_80_listener() { return ctx.addition(); });
            i0.ɵɵtext(81, "Add");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(82, "button", 6);
            i0.ɵɵlistener("click", function App_Template_button_click_82_listener() { return ctx.subtraction(); });
            i0.ɵɵtext(83, "Subtract");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(84, "button", 6);
            i0.ɵɵlistener("click", function App_Template_button_click_84_listener() { return ctx.multiplication(); });
            i0.ɵɵtext(85, "Multiply");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(86, "button", 6);
            i0.ɵɵlistener("click", function App_Template_button_click_86_listener() { return ctx.division(); });
            i0.ɵɵtext(87, "Divide");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(88, "p", 13);
            i0.ɵɵtext(89);
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(21);
            i0.ɵɵtextInterpolate1("Input: ", ctx.squareInputs.join(", "));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.squaredNumbers().join(", ") || "Run the exercise to see results");
            i0.ɵɵadvance(10);
            i0.ɵɵtextInterpolate1("Salaries: ", ctx.salaries.join(", "));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.filteredSalaries().join(", ") || "Run the exercise to see results");
            i0.ɵɵadvance(15);
            i0.ɵɵtextInterpolate(ctx.intervalNumbers().join(", ") || "Numbers appear once per second");
            i0.ɵɵadvance(9);
            i0.ɵɵtextInterpolate(ctx.multiplesOfFive().join(", ") || "Multiples appear once per second");
            i0.ɵɵadvance(9);
            i0.ɵɵtextInterpolate(ctx.evenNumberSquares().join(", ") || "Results appear once per second");
            i0.ɵɵadvance(5);
            i0.ɵɵtwoWayProperty("ngModel", ctx.num1);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵtwoWayProperty("ngModel", ctx.num2);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(11);
            i0.ɵɵtextInterpolate1("Result: ", ctx.result);
        } }, dependencies: [FormsModule, i1.DefaultValueAccessor, i1.NumberValueAccessor, i1.NgControlStatus, i1.NgModel], styles: ["[_nghost-%COMP%] {\r\n  display: block;\r\n  min-height: 100vh;\r\n  color: #172033;\r\n  background: #f3f6fb;\r\n}\r\n\r\n.page[_ngcontent-%COMP%] {\r\n  width: min(1100px, calc(100% - 32px));\r\n  margin: 0 auto;\r\n  padding: 40px 0;\r\n}\r\n\r\n.page-header[_ngcontent-%COMP%] {\r\n  margin-bottom: 28px;\r\n}\r\n\r\n.page-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\r\n  margin: 4px 0 8px;\r\n  font-size: clamp(2rem, 5vw, 3rem);\r\n}\r\n\r\n.page-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  color: #58657a;\r\n}\r\n\r\n.eyebrow[_ngcontent-%COMP%] {\r\n  margin: 0;\r\n  color: #3759a8 !important;\r\n  font-size: 0.8rem;\r\n  font-weight: 700;\r\n  letter-spacing: 0.12em;\r\n  text-transform: uppercase;\r\n}\r\n\r\n.exercise-grid[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));\r\n  gap: 16px;\r\n}\r\n\r\n.exercise-card[_ngcontent-%COMP%], \r\n.calculator-card[_ngcontent-%COMP%] {\r\n  padding: 20px;\r\n  border: 1px solid #dfe5ef;\r\n  border-radius: 12px;\r\n  background: #fff;\r\n  box-shadow: 0 4px 14px rgb(23 32 51 / 5%);\r\n}\r\n\r\n.exercise-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], \r\n.calculator-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\r\n  margin: 0 0 8px;\r\n  font-size: 1.15rem;\r\n}\r\n\r\n.exercise-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  min-height: 42px;\r\n  color: #58657a;\r\n  line-height: 1.5;\r\n}\r\n\r\n.exercise-card[_ngcontent-%COMP%]   .input-values[_ngcontent-%COMP%] {\r\n  min-height: 0;\r\n  overflow-wrap: anywhere;\r\n  font-size: 0.85rem;\r\n}\r\n\r\ncode[_ngcontent-%COMP%] {\r\n  padding: 2px 5px;\r\n  border-radius: 4px;\r\n  background: #eef2fa;\r\n  color: #273f80;\r\n}\r\n\r\nbutton[_ngcontent-%COMP%] {\r\n  padding: 9px 13px;\r\n  border: 0;\r\n  border-radius: 6px;\r\n  background: #3759a8;\r\n  color: #fff;\r\n  cursor: pointer;\r\n  font: inherit;\r\n}\r\n\r\nbutton[_ngcontent-%COMP%]:hover {\r\n  background: #294688;\r\n}\r\n\r\n.exercise-card[_ngcontent-%COMP%]   output[_ngcontent-%COMP%] {\r\n  display: block;\r\n  min-height: 24px;\r\n  margin-top: 14px;\r\n  color: #243f7c;\r\n  font-weight: 600;\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n.calculator-card[_ngcontent-%COMP%] {\r\n  margin-top: 24px;\r\n}\r\n\r\n.calculator-inputs[_ngcontent-%COMP%], \r\n.calculator-buttons[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 10px;\r\n  margin-top: 12px;\r\n}\r\n\r\n.calculator-inputs[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\r\n  flex: 1 1 180px;\r\n  min-width: 0;\r\n  padding: 10px;\r\n  border: 1px solid #cbd4e2;\r\n  border-radius: 6px;\r\n  font: inherit;\r\n}\r\n\r\n.calculator-result[_ngcontent-%COMP%] {\r\n  margin-bottom: 0;\r\n  font-weight: 700;\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(App, [{
        type: Component,
        args: [{ selector: 'app-root', imports: [FormsModule], template: "<main class=\"page\">\r\n  <header class=\"page-header\">\r\n    <p class=\"eyebrow\">RxJS practice</p>\r\n    <h1>Operator Exercises</h1>\r\n    <p>Run each exercise to see how RxJS operators transform and limit streams.</p>\r\n  </header>\r\n\r\n  <section class=\"exercise-grid\" aria-label=\"RxJS exercises\">\r\n    <article class=\"exercise-card\">\r\n      <h2>1. Square five numbers</h2>\r\n      <p>Uses <code>of()</code> and <code>map()</code>.</p>\r\n      <p class=\"input-values\">Input: {{ squareInputs.join(', ') }}</p>\r\n      <button (click)=\"calculateSquares()\">Calculate squares</button>\r\n      <output>{{ squaredNumbers().join(', ') || 'Run the exercise to see results' }}</output>\r\n    </article>\r\n\r\n    <article class=\"exercise-card\">\r\n      <h2>2. Filter salaries</h2>\r\n      <p>Shows salaries greater than \u20B950,000 using <code>filter()</code>.</p>\r\n      <p class=\"input-values\">Salaries: {{ salaries.join(', ') }}</p>\r\n      <button (click)=\"filterSalaries()\">Filter salaries</button>\r\n      <output>{{ filteredSalaries().join(', ') || 'Run the exercise to see results' }}</output>\r\n    </article>\r\n\r\n    <article class=\"exercise-card\">\r\n      <h2>3. Generate ten numbers</h2>\r\n      <p>Uses <code>interval()</code> and <code>take(10)</code>.</p>\r\n      <button (click)=\"generateTenNumbers()\">Start interval</button>\r\n      <output>{{ intervalNumbers().join(', ') || 'Numbers appear once per second' }}</output>\r\n    </article>\r\n\r\n    <article class=\"exercise-card\">\r\n      <h2>4. Multiples of five</h2>\r\n      <p>Emits one multiple each second and stops after ten emissions.</p>\r\n      <button (click)=\"generateMultiplesOfFive()\">Start multiples</button>\r\n      <output>{{ multiplesOfFive().join(', ') || 'Multiples appear once per second' }}</output>\r\n    </article>\r\n\r\n    <article class=\"exercise-card\">\r\n      <h2>5. Squares of even numbers</h2>\r\n      <p>Filters out odd numbers, squares the remaining values, then takes five emissions.</p>\r\n      <button (click)=\"generateEvenNumberSquares()\">Start even squares</button>\r\n      <output>{{ evenNumberSquares().join(', ') || 'Results appear once per second' }}</output>\r\n    </article>\r\n  </section>\r\n\r\n  <section class=\"calculator-card\" aria-labelledby=\"calculator-title\">\r\n    <h2 id=\"calculator-title\">Calculator</h2>\r\n    <div class=\"calculator-inputs\">\r\n      <input type=\"number\" [(ngModel)]=\"num1\" placeholder=\"Enter first number\" aria-label=\"First number\">\r\n      <input type=\"number\" [(ngModel)]=\"num2\" placeholder=\"Enter second number\" aria-label=\"Second number\">\r\n    </div>\r\n    <div class=\"calculator-buttons\">\r\n      <button (click)=\"addition()\">Add</button>\r\n      <button (click)=\"subtraction()\">Subtract</button>\r\n      <button (click)=\"multiplication()\">Multiply</button>\r\n      <button (click)=\"division()\">Divide</button>\r\n    </div>\r\n    <p class=\"calculator-result\">Result: {{ result }}</p>\r\n  </section>\r\n</main>\r\n", styles: [":host {\r\n  display: block;\r\n  min-height: 100vh;\r\n  color: #172033;\r\n  background: #f3f6fb;\r\n}\r\n\r\n.page {\r\n  width: min(1100px, calc(100% - 32px));\r\n  margin: 0 auto;\r\n  padding: 40px 0;\r\n}\r\n\r\n.page-header {\r\n  margin-bottom: 28px;\r\n}\r\n\r\n.page-header h1 {\r\n  margin: 4px 0 8px;\r\n  font-size: clamp(2rem, 5vw, 3rem);\r\n}\r\n\r\n.page-header p {\r\n  color: #58657a;\r\n}\r\n\r\n.eyebrow {\r\n  margin: 0;\r\n  color: #3759a8 !important;\r\n  font-size: 0.8rem;\r\n  font-weight: 700;\r\n  letter-spacing: 0.12em;\r\n  text-transform: uppercase;\r\n}\r\n\r\n.exercise-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));\r\n  gap: 16px;\r\n}\r\n\r\n.exercise-card,\r\n.calculator-card {\r\n  padding: 20px;\r\n  border: 1px solid #dfe5ef;\r\n  border-radius: 12px;\r\n  background: #fff;\r\n  box-shadow: 0 4px 14px rgb(23 32 51 / 5%);\r\n}\r\n\r\n.exercise-card h2,\r\n.calculator-card h2 {\r\n  margin: 0 0 8px;\r\n  font-size: 1.15rem;\r\n}\r\n\r\n.exercise-card p {\r\n  min-height: 42px;\r\n  color: #58657a;\r\n  line-height: 1.5;\r\n}\r\n\r\n.exercise-card .input-values {\r\n  min-height: 0;\r\n  overflow-wrap: anywhere;\r\n  font-size: 0.85rem;\r\n}\r\n\r\ncode {\r\n  padding: 2px 5px;\r\n  border-radius: 4px;\r\n  background: #eef2fa;\r\n  color: #273f80;\r\n}\r\n\r\nbutton {\r\n  padding: 9px 13px;\r\n  border: 0;\r\n  border-radius: 6px;\r\n  background: #3759a8;\r\n  color: #fff;\r\n  cursor: pointer;\r\n  font: inherit;\r\n}\r\n\r\nbutton:hover {\r\n  background: #294688;\r\n}\r\n\r\n.exercise-card output {\r\n  display: block;\r\n  min-height: 24px;\r\n  margin-top: 14px;\r\n  color: #243f7c;\r\n  font-weight: 600;\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n.calculator-card {\r\n  margin-top: 24px;\r\n}\r\n\r\n.calculator-inputs,\r\n.calculator-buttons {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 10px;\r\n  margin-top: 12px;\r\n}\r\n\r\n.calculator-inputs input {\r\n  flex: 1 1 180px;\r\n  min-width: 0;\r\n  padding: 10px;\r\n  border: 1px solid #cbd4e2;\r\n  border-radius: 6px;\r\n  font: inherit;\r\n}\r\n\r\n.calculator-result {\r\n  margin-bottom: 0;\r\n  font-weight: 700;\r\n}\r\n"] }]
    }], () => [{ type: Calculator }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(App, { className: "App", filePath: "src/app/app.ts", lineNumber: 13 }); })();
