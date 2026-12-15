import { Injectable } from '@angular/core';
import * as i0 from "@angular/core";
export class Calculator {
    add(a, b) {
        return a + b;
    }
    sub(a, b) {
        return a - b;
    }
    mul(a, b) {
        return a * b;
    }
    div(a, b) {
        return a / b;
    }
    static ɵfac = function Calculator_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || Calculator)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: Calculator, factory: Calculator.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(Calculator, [{
        type: Injectable,
        args: [{
                providedIn: 'root'
            }]
    }], null, null); })();
