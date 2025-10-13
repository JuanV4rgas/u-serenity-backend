"use strict";
(self["webpackChunku_serenity_frontend"] = self["webpackChunku_serenity_frontend"] || []).push([["common"],{

/***/ 4091:
/*!************************************************************************************!*\
  !*** ./src/app/components/shared/bottom-navigation/bottom-navigation.component.ts ***!
  \************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BottomNavigationComponent: () => (/* binding */ BottomNavigationComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var lucide_angular__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide-angular */ 4284);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 5072);






function BottomNavigationComponent_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "button", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function BottomNavigationComponent_button_2_Template_button_click_0_listener() {
      const item_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.onScreenChange(item_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "lucide-icon", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "span", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassMap"]("flex flex-col items-center justify-center py-2 px-3 rounded-lg transition-colors duration-200 " + (ctx_r2.activeScreen === item_r2.id ? "text-purple-600 bg-purple-50" : "text-gray-500 hover:text-gray-700"));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("name", item_r2.icon);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](item_r2.label);
  }
}
class BottomNavigationComponent {
  constructor(router) {
    this.router = router;
    this.activeScreen = '';
    // Icons
    this.Home = lucide_angular__WEBPACK_IMPORTED_MODULE_1__.Home;
    this.Heart = lucide_angular__WEBPACK_IMPORTED_MODULE_1__.Heart;
    this.BookOpen = lucide_angular__WEBPACK_IMPORTED_MODULE_1__.BookOpen;
    this.User = lucide_angular__WEBPACK_IMPORTED_MODULE_1__.User;
    this.navItems = [{
      id: "home",
      label: "Inicio",
      icon: lucide_angular__WEBPACK_IMPORTED_MODULE_1__.Home,
      route: "/patient/home"
    }, {
      id: "emotions",
      label: "Emociones",
      icon: lucide_angular__WEBPACK_IMPORTED_MODULE_1__.Heart,
      route: "/patient/emotions"
    }, {
      id: "library",
      label: "Biblioteca",
      icon: lucide_angular__WEBPACK_IMPORTED_MODULE_1__.BookOpen,
      route: "/patient/library"
    }, {
      id: "profile",
      label: "Perfil",
      icon: lucide_angular__WEBPACK_IMPORTED_MODULE_1__.User,
      route: "/patient/profile"
    }];
  }
  onScreenChange(item) {
    this.router.navigate([item.route]);
  }
  static {
    this.ɵfac = function BottomNavigationComponent_Factory(t) {
      return new (t || BottomNavigationComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: BottomNavigationComponent,
      selectors: [["app-bottom-navigation"]],
      inputs: {
        activeScreen: "activeScreen"
      },
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵStandaloneFeature"]],
      decls: 3,
      vars: 1,
      consts: [[1, "fixed", "bottom-0", "left-0", "right-0", "bg-white", "border-t", "border-gray-200", "px-4", "py-2", "safe-area-pb", "z-50"], [1, "flex", "justify-around", "items-center", "max-w-md", "mx-auto"], [3, "class", "click", 4, "ngFor", "ngForOf"], [3, "click"], [1, "w-5", "h-5", "mb-1", 3, "name"], [1, "text-xs"]],
      template: function BottomNavigationComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0)(1, "div", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](2, BottomNavigationComponent_button_2_Template, 4, 4, "button", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", ctx.navItems);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_3__.NgForOf, lucide_angular__WEBPACK_IMPORTED_MODULE_1__.LucideAngularModule, lucide_angular__WEBPACK_IMPORTED_MODULE_1__.LucideAngularComponent],
      styles: ["\n\n.safe-area-pb[_ngcontent-%COMP%] {\n  padding-bottom: env(safe-area-inset-bottom);\n}\n\n\n\n.fixed[_ngcontent-%COMP%] {\n  position: fixed;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  z-index: 50;\n}\n\n\n\nbutton[_ngcontent-%COMP%] {\n  transition: all 0.2s ease-in-out;\n}\n\nbutton[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px);\n}\n\n\n\n.text-purple-600[_ngcontent-%COMP%] {\n  color: #9333ea;\n}\n\n.bg-purple-50[_ngcontent-%COMP%] {\n  background-color: #faf5ff;\n}\n\n\n\n.hover\\:text-gray-700[_ngcontent-%COMP%]:hover {\n  color: #374151;\n}\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImJvdHRvbS1uYXZpZ2F0aW9uLmNvbXBvbmVudC5jc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsNkJBQTZCO0FBQzdCO0VBQ0UsMkNBQTJDO0FBQzdDOztBQUVBLDhDQUE4QztBQUM5QztFQUNFLGVBQWU7RUFDZixTQUFTO0VBQ1QsT0FBTztFQUNQLFFBQVE7RUFDUixXQUFXO0FBQ2I7O0FBRUEseUNBQXlDO0FBQ3pDO0VBQ0UsZ0NBQWdDO0FBQ2xDOztBQUVBO0VBQ0UsMkJBQTJCO0FBQzdCOztBQUVBLHlCQUF5QjtBQUN6QjtFQUNFLGNBQWM7QUFDaEI7O0FBRUE7RUFDRSx5QkFBeUI7QUFDM0I7O0FBRUEsa0JBQWtCO0FBQ2xCO0VBQ0UsY0FBYztBQUNoQiIsImZpbGUiOiJib3R0b20tbmF2aWdhdGlvbi5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLyogQm90dG9tIG5hdmlnYXRpb24gc3R5bGVzICovXHJcbi5zYWZlLWFyZWEtcGIge1xyXG4gIHBhZGRpbmctYm90dG9tOiBlbnYoc2FmZS1hcmVhLWluc2V0LWJvdHRvbSk7XHJcbn1cclxuXHJcbi8qIEVuc3VyZSB0aGUgbmF2aWdhdGlvbiBzdGF5cyBhdCB0aGUgYm90dG9tICovXHJcbi5maXhlZCB7XHJcbiAgcG9zaXRpb246IGZpeGVkO1xyXG4gIGJvdHRvbTogMDtcclxuICBsZWZ0OiAwO1xyXG4gIHJpZ2h0OiAwO1xyXG4gIHotaW5kZXg6IDUwO1xyXG59XHJcblxyXG4vKiBTbW9vdGggdHJhbnNpdGlvbnMgZm9yIGFjdGl2ZSBzdGF0ZXMgKi9cclxuYnV0dG9uIHtcclxuICB0cmFuc2l0aW9uOiBhbGwgMC4ycyBlYXNlLWluLW91dDtcclxufVxyXG5cclxuYnV0dG9uOmhvdmVyIHtcclxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTFweCk7XHJcbn1cclxuXHJcbi8qIEFjdGl2ZSBzdGF0ZSBzdHlsaW5nICovXHJcbi50ZXh0LXB1cnBsZS02MDAge1xyXG4gIGNvbG9yOiAjOTMzM2VhO1xyXG59XHJcblxyXG4uYmctcHVycGxlLTUwIHtcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmFmNWZmO1xyXG59XHJcblxyXG4vKiBIb3ZlciBlZmZlY3RzICovXHJcbi5ob3ZlclxcOnRleHQtZ3JheS03MDA6aG92ZXIge1xyXG4gIGNvbG9yOiAjMzc0MTUxO1xyXG59XHJcbiJdfQ== */\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvY29tcG9uZW50cy9zaGFyZWQvYm90dG9tLW5hdmlnYXRpb24vYm90dG9tLW5hdmlnYXRpb24uY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSw2QkFBNkI7QUFDN0I7RUFDRSwyQ0FBMkM7QUFDN0M7O0FBRUEsOENBQThDO0FBQzlDO0VBQ0UsZUFBZTtFQUNmLFNBQVM7RUFDVCxPQUFPO0VBQ1AsUUFBUTtFQUNSLFdBQVc7QUFDYjs7QUFFQSx5Q0FBeUM7QUFDekM7RUFDRSxnQ0FBZ0M7QUFDbEM7O0FBRUE7RUFDRSwyQkFBMkI7QUFDN0I7O0FBRUEseUJBQXlCO0FBQ3pCO0VBQ0UsY0FBYztBQUNoQjs7QUFFQTtFQUNFLHlCQUF5QjtBQUMzQjs7QUFFQSxrQkFBa0I7QUFDbEI7RUFDRSxjQUFjO0FBQ2hCOztBQUVBLDQ4Q0FBNDhDIiwic291cmNlc0NvbnRlbnQiOlsiLyogQm90dG9tIG5hdmlnYXRpb24gc3R5bGVzICovXHJcbi5zYWZlLWFyZWEtcGIge1xyXG4gIHBhZGRpbmctYm90dG9tOiBlbnYoc2FmZS1hcmVhLWluc2V0LWJvdHRvbSk7XHJcbn1cclxuXHJcbi8qIEVuc3VyZSB0aGUgbmF2aWdhdGlvbiBzdGF5cyBhdCB0aGUgYm90dG9tICovXHJcbi5maXhlZCB7XHJcbiAgcG9zaXRpb246IGZpeGVkO1xyXG4gIGJvdHRvbTogMDtcclxuICBsZWZ0OiAwO1xyXG4gIHJpZ2h0OiAwO1xyXG4gIHotaW5kZXg6IDUwO1xyXG59XHJcblxyXG4vKiBTbW9vdGggdHJhbnNpdGlvbnMgZm9yIGFjdGl2ZSBzdGF0ZXMgKi9cclxuYnV0dG9uIHtcclxuICB0cmFuc2l0aW9uOiBhbGwgMC4ycyBlYXNlLWluLW91dDtcclxufVxyXG5cclxuYnV0dG9uOmhvdmVyIHtcclxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTFweCk7XHJcbn1cclxuXHJcbi8qIEFjdGl2ZSBzdGF0ZSBzdHlsaW5nICovXHJcbi50ZXh0LXB1cnBsZS02MDAge1xyXG4gIGNvbG9yOiAjOTMzM2VhO1xyXG59XHJcblxyXG4uYmctcHVycGxlLTUwIHtcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmFmNWZmO1xyXG59XHJcblxyXG4vKiBIb3ZlciBlZmZlY3RzICovXHJcbi5ob3ZlclxcOnRleHQtZ3JheS03MDA6aG92ZXIge1xyXG4gIGNvbG9yOiAjMzc0MTUxO1xyXG59XHJcbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
    });
  }
}

/***/ }),

/***/ 8693:
/*!**************************************************************!*\
  !*** ./src/app/components/shared/navbar/navbar.component.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NavbarComponent: () => (/* binding */ NavbarComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _services_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../services/auth.service */ 4796);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 5072);





function NavbarComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 13)(1, "span", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "button", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function NavbarComponent_div_8_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r1.logout());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6, " Cerrar Sesi\u00F3n ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate2"]("", ctx_r1.currentUser.firstName, " ", ctx_r1.currentUser.lastName, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", ctx_r1.getInitials(), " ");
  }
}
function NavbarComponent__svg_path_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](0, "path", 17);
  }
}
function NavbarComponent__svg_path_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](0, "path", 18);
  }
}
function NavbarComponent_div_16_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 22)(1, "div", 23)(2, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "span", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "button", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function NavbarComponent_div_16_div_2_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r1.logout());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7, " Cerrar Sesi\u00F3n ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", ctx_r1.getInitials(), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate2"]("", ctx_r1.currentUser.firstName, " ", ctx_r1.currentUser.lastName, "");
  }
}
function NavbarComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 19)(1, "div", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](2, NavbarComponent_div_16_div_2_Template, 8, 3, "div", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r1.currentUser);
  }
}
class NavbarComponent {
  constructor(authService, router) {
    this.authService = authService;
    this.router = router;
    this.currentUser = null;
    this.mobileMenuOpen = false;
  }
  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }
  logout() {
    this.authService.logout();
  }
  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }
  getInitials() {
    if (!this.currentUser) return "";
    return `${this.currentUser.firstName[0]}${this.currentUser.lastName[0]}`.toUpperCase();
  }
  static {
    this.ɵfac = function NavbarComponent_Factory(t) {
      return new (t || NavbarComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_services_auth_service__WEBPACK_IMPORTED_MODULE_0__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: NavbarComponent,
      selectors: [["app-navbar"]],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵStandaloneFeature"]],
      decls: 17,
      vars: 4,
      consts: [[1, "bg-white", "shadow-md"], [1, "max-w-7xl", "mx-auto", "px-4", "sm:px-6", "lg:px-8"], [1, "flex", "justify-between", "h-16"], [1, "flex", "items-center"], [1, "text-2xl", "font-bold", "text-indigo-600"], [1, "hidden", "md:flex", "items-center", "space-x-4"], ["class", "flex items-center space-x-4", 4, "ngIf"], [1, "md:hidden", "flex", "items-center"], [1, "text-gray-700", "hover:text-indigo-600", "focus:outline-none", 3, "click"], ["fill", "none", "stroke", "currentColor", "viewBox", "0 0 24 24", 1, "h-6", "w-6"], ["stroke-linecap", "round", "stroke-linejoin", "round", "stroke-width", "2", "d", "M4 6h16M4 12h16M4 18h16", 4, "ngIf"], ["stroke-linecap", "round", "stroke-linejoin", "round", "stroke-width", "2", "d", "M6 18L18 6M6 6l12 12", 4, "ngIf"], ["class", "md:hidden border-t border-gray-200", 4, "ngIf"], [1, "flex", "items-center", "space-x-4"], [1, "text-gray-700"], [1, "w-10", "h-10", "bg-indigo-600", "text-white", "rounded-full", "flex", "items-center", "justify-center", "font-semibold"], [1, "px-4", "py-2", "bg-red-600", "text-white", "rounded-lg", "hover:bg-red-700", "transition", 3, "click"], ["stroke-linecap", "round", "stroke-linejoin", "round", "stroke-width", "2", "d", "M4 6h16M4 12h16M4 18h16"], ["stroke-linecap", "round", "stroke-linejoin", "round", "stroke-width", "2", "d", "M6 18L18 6M6 6l12 12"], [1, "md:hidden", "border-t", "border-gray-200"], [1, "px-4", "py-4", "space-y-3"], ["class", "space-y-3", 4, "ngIf"], [1, "space-y-3"], [1, "flex", "items-center", "space-x-3"], [1, "w-full", "px-4", "py-2", "bg-red-600", "text-white", "rounded-lg", "hover:bg-red-700", "transition", 3, "click"]],
      template: function NavbarComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "nav", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "h1", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5, "U-Serenity");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6, " Desktop Navigation ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](7, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](8, NavbarComponent_div_8_Template, 7, 3, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](9, " Mobile menu button ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](10, "div", 7)(11, "button", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function NavbarComponent_Template_button_click_11_listener() {
            return ctx.toggleMobileMenu();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnamespaceSVG"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](12, "svg", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](13, NavbarComponent__svg_path_13_Template, 1, 0, "path", 10)(14, NavbarComponent__svg_path_14_Template, 1, 0, "path", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](15, " Mobile Navigation ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](16, NavbarComponent_div_16_Template, 3, 1, "div", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.currentUser);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", !ctx.mobileMenuOpen);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.mobileMenuOpen);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.mobileMenuOpen);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_3__.NgIf],
      styles: ["\n\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIm5hdmJhci5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLHFDQUFxQyIsImZpbGUiOiJuYXZiYXIuY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIi8qIFRhaWx3aW5kIGNsYXNzZXMgYXJlIHVzZWQgaW5saW5lICovXHJcbiJdfQ== */\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvY29tcG9uZW50cy9zaGFyZWQvbmF2YmFyL25hdmJhci5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLHFDQUFxQzs7QUFFckMsb1NBQW9TIiwic291cmNlc0NvbnRlbnQiOlsiLyogVGFpbHdpbmQgY2xhc3NlcyBhcmUgdXNlZCBpbmxpbmUgKi9cclxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
    });
  }
}

/***/ }),

/***/ 7945:
/*!*******************************************!*\
  !*** ./src/app/services/admin.service.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AdminService: () => (/* binding */ AdminService)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 6443);


class AdminService {
  constructor(http) {
    this.http = http;
    this.apiUrl = "http://localhost:8080/api/admin";
  }
  getDashboardStats() {
    return this.http.get(`${this.apiUrl}/stats`);
  }
  getRecentActivity() {
    return this.http.get(`${this.apiUrl}/activity`);
  }
  getAllUsers() {
    return this.http.get(`${this.apiUrl}/users`);
  }
  updateUser(userId, userData) {
    return this.http.put(`${this.apiUrl}/users/${userId}`, userData);
  }
  deleteUser(userId) {
    return this.http.delete(`${this.apiUrl}/users/${userId}`);
  }
  toggleUserStatus(userId) {
    return this.http.post(`${this.apiUrl}/users/${userId}/toggle-status`, {});
  }
  getPendingProfessionals() {
    return this.http.get(`${this.apiUrl}/professionals/pending`);
  }
  approveProfessional(professionalId) {
    return this.http.post(`${this.apiUrl}/professionals/${professionalId}/approve`, {});
  }
  rejectProfessional(professionalId, reason) {
    return this.http.post(`${this.apiUrl}/professionals/${professionalId}/reject`, {
      reason
    });
  }
  static {
    this.ɵfac = function AdminService_Factory(t) {
      return new (t || AdminService)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({
      token: AdminService,
      factory: AdminService.ɵfac,
      providedIn: "root"
    });
  }
}

/***/ }),

/***/ 9332:
/*!*******************************************!*\
  !*** ./src/app/services/alert.service.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AlertService: () => (/* binding */ AlertService)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 6443);


class AlertService {
  constructor(http) {
    this.http = http;
    this.apiUrl = "http://localhost:8080/api/alerts";
  }
  getPatientAlerts(patientId) {
    return this.http.get(`${this.apiUrl}/patient/${patientId}`);
  }
  getAllUnresolvedAlerts() {
    return this.http.get(`${this.apiUrl}/unresolved`);
  }
  resolveAlert(alertId) {
    return this.http.put(`${this.apiUrl}/${alertId}/resolve`, {});
  }
  static {
    this.ɵfac = function AlertService_Factory(t) {
      return new (t || AlertService)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({
      token: AlertService,
      factory: AlertService.ɵfac,
      providedIn: "root"
    });
  }
}

/***/ }),

/***/ 547:
/*!*************************************************!*\
  !*** ./src/app/services/appointment.service.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppointmentService: () => (/* binding */ AppointmentService)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 6443);


class AppointmentService {
  constructor(http) {
    this.http = http;
    this.apiUrl = "http://localhost:8080/api/appointments";
    this.userApiUrl = "http://localhost:8080/api/users";
  }
  createAppointment(request) {
    return this.http.post(`${this.apiUrl}`, request);
  }
  updateAppointment(appointmentId, newTime) {
    return this.http.put(`${this.apiUrl}/${appointmentId}?newTime=${newTime}`, {});
  }
  cancelAppointment(appointmentId) {
    return this.http.delete(`${this.apiUrl}/${appointmentId}?reason=Cancelled by user`);
  }
  completeAppointment(appointmentId, notes) {
    const url = notes ? `${this.apiUrl}/${appointmentId}/complete?notes=${notes}` : `${this.apiUrl}/${appointmentId}/complete`;
    return this.http.post(url, {});
  }
  getPatientAppointments(patientId) {
    return this.http.get(`${this.apiUrl}/patient/${patientId}`);
  }
  getProfessionalAppointments(professionalId) {
    return this.http.get(`${this.apiUrl}/professional/${professionalId}`);
  }
  getProfessionalAppointmentsInRange(professionalId, start, end) {
    return this.http.get(`${this.apiUrl}/professional/${professionalId}/range?start=${start}&end=${end}`);
  }
  getAvailableProfessionals() {
    return this.http.get(`${this.userApiUrl}/professionals`);
  }
  static {
    this.ɵfac = function AppointmentService_Factory(t) {
      return new (t || AppointmentService)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({
      token: AppointmentService,
      factory: AppointmentService.ɵfac,
      providedIn: "root"
    });
  }
}

/***/ }),

/***/ 1659:
/*!*********************************************!*\
  !*** ./src/app/services/emotion.service.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EmotionService: () => (/* binding */ EmotionService)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 6443);


class EmotionService {
  constructor(http) {
    this.http = http;
    this.apiUrl = "http://localhost:8080/api/emotions";
  }
  createEntry(patientId, request) {
    return this.http.post(`${this.apiUrl}/patient/${patientId}`, request);
  }
  getPatientEntries(patientId) {
    return this.http.get(`${this.apiUrl}/patient/${patientId}`);
  }
  getPatientEntriesInRange(patientId, start, end) {
    return this.http.get(`${this.apiUrl}/patient/${patientId}/range?start=${start}&end=${end}`);
  }
  static {
    this.ɵfac = function EmotionService_Factory(t) {
      return new (t || EmotionService)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({
      token: EmotionService,
      factory: EmotionService.ɵfac,
      providedIn: "root"
    });
  }
}

/***/ }),

/***/ 796:
/*!******************************************!*\
  !*** ./src/app/services/phq9.service.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Phq9Service: () => (/* binding */ Phq9Service)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 6443);


class Phq9Service {
  constructor(http) {
    this.http = http;
    this.apiUrl = "http://localhost:8080/api/phq9";
  }
  createSurvey(patientId, request) {
    return this.http.post(`${this.apiUrl}/patient/${patientId}`, request);
  }
  getPatientSurveys(patientId) {
    return this.http.get(`${this.apiUrl}/patient/${patientId}`);
  }
  getLatestSurvey(patientId) {
    return this.http.get(`${this.apiUrl}/patient/${patientId}/latest`);
  }
  static {
    this.ɵfac = function Phq9Service_Factory(t) {
      return new (t || Phq9Service)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({
      token: Phq9Service,
      factory: Phq9Service.ɵfac,
      providedIn: "root"
    });
  }
}

/***/ }),

/***/ 9885:
/*!******************************************!*\
  !*** ./src/app/services/user.service.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UserService: () => (/* binding */ UserService)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 6443);


class UserService {
  constructor(http) {
    this.http = http;
    this.apiUrl = "http://localhost:8080/api/users";
  }
  getUserById(id) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
  getAllProfessionals() {
    return this.http.get(`${this.apiUrl}/professionals`);
  }
  getAllPatients() {
    return this.http.get(`${this.apiUrl}/patients`);
  }
  deactivateUser(id) {
    return this.http.put(`${this.apiUrl}/${id}/deactivate`, {});
  }
  verifyProfessional(id) {
    return this.http.put(`${this.apiUrl}/${id}/verify-professional`, {});
  }
  static {
    this.ɵfac = function UserService_Factory(t) {
      return new (t || UserService)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({
      token: UserService,
      factory: UserService.ɵfac,
      providedIn: "root"
    });
  }
}

/***/ })

}]);
//# sourceMappingURL=common.js.map