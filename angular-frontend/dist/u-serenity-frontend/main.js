"use strict";
(self["webpackChunku_serenity_frontend"] = self["webpackChunku_serenity_frontend"] || []).push([["main"],{

/***/ 92:
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppComponent: () => (/* binding */ AppComponent)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);


class AppComponent {
  constructor() {
    this.title = "U-Serenity";
  }
  static {
    this.ɵfac = function AppComponent_Factory(t) {
      return new (t || AppComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: AppComponent,
      selectors: [["app-root"]],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵStandaloneFeature"]],
      decls: 1,
      vars: 0,
      template: function AppComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "router-outlet");
        }
      },
      dependencies: [_angular_router__WEBPACK_IMPORTED_MODULE_1__.RouterOutlet],
      encapsulation: 2
    });
  }
}

/***/ }),

/***/ 2181:
/*!*******************************!*\
  !*** ./src/app/app.routes.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   routes: () => (/* binding */ routes)
/* harmony export */ });
/* harmony import */ var _guards_auth_guard__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./guards/auth.guard */ 1620);
/* harmony import */ var _guards_role_guard__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./guards/role.guard */ 5458);


const routes = [{
  path: "",
  redirectTo: "/login",
  pathMatch: "full"
}, {
  path: "login",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-node_modules_lucide-angular_fesm2020_lucide-angular_mjs"), __webpack_require__.e("default-node_modules_rxjs_dist_esm_internal_operators_share_js-node_modules_angular_material_-9b099b"), __webpack_require__.e("default-node_modules_angular_material_fesm2022_input_mjs-node_modules_angular_material_fesm20-ebbaf4"), __webpack_require__.e("default-node_modules_angular_material_fesm2022_icon_mjs"), __webpack_require__.e("src_app_components_auth_login_login_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./components/auth/login/login.component */ 4860)).then(m => m.LoginComponent)
}, {
  path: "register",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-node_modules_rxjs_dist_esm_internal_operators_share_js-node_modules_angular_material_-9b099b"), __webpack_require__.e("default-node_modules_angular_material_fesm2022_input_mjs-node_modules_angular_material_fesm20-ebbaf4"), __webpack_require__.e("src_app_components_auth_register_register_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./components/auth/register/register.component */ 3464)).then(m => m.RegisterComponent)
}, {
  path: "verify",
  loadComponent: () => __webpack_require__.e(/*! import() */ "src_app_components_auth_verify-email_verify-email_component_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./components/auth/verify-email/verify-email.component */ 3174)).then(m => m.VerifyEmailComponent)
}, {
  path: "forgot-password",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("src_app_components_auth_forgot-password_forgot-password_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./components/auth/forgot-password/forgot-password.component */ 2752)).then(m => m.ForgotPasswordComponent)
}, {
  path: "reset-password",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("src_app_components_auth_reset-password_reset-password_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./components/auth/reset-password/reset-password.component */ 8848)).then(m => m.ResetPasswordComponent)
}, {
  path: "patient",
  canActivate: [_guards_auth_guard__WEBPACK_IMPORTED_MODULE_0__.AuthGuard, _guards_role_guard__WEBPACK_IMPORTED_MODULE_1__.roleGuard],
  data: {
    role: "PATIENT"
  },
  children: [{
    path: "dashboard",
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_lucide-angular_fesm2020_lucide-angular_mjs"), __webpack_require__.e("common"), __webpack_require__.e("src_app_components_patient_dashboard_dashboard_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./components/patient/dashboard/dashboard.component */ 2315)).then(m => m.DashboardComponent)
  }, {
    path: "emotions",
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-node_modules_lucide-angular_fesm2020_lucide-angular_mjs"), __webpack_require__.e("common"), __webpack_require__.e("src_app_components_patient_emotions_emotions_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./components/patient/emotions/emotions.component */ 3097)).then(m => m.EmotionsComponent)
  }, {
    path: "phq9",
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("common"), __webpack_require__.e("src_app_components_patient_phq9_phq9_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./components/patient/phq9/phq9.component */ 7593)).then(m => m.Phq9Component)
  }, {
    path: "appointments",
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("common"), __webpack_require__.e("src_app_components_patient_appointments_appointments_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./components/patient/appointments/appointments.component */ 8905)).then(m => m.PatientAppointmentsComponent)
  }, {
    path: "home",
    canActivate: [_guards_auth_guard__WEBPACK_IMPORTED_MODULE_0__.AuthGuard],
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_lucide-angular_fesm2020_lucide-angular_mjs"), __webpack_require__.e("default-node_modules_rxjs_dist_esm_internal_operators_share_js-node_modules_angular_material_-9b099b"), __webpack_require__.e("default-node_modules_angular_material_fesm2022_icon_mjs"), __webpack_require__.e("common"), __webpack_require__.e("src_app_components_patient_home_home_component_ts-node_modules_rxjs_dist_esm_internal_observa-e9be3e")]).then(__webpack_require__.bind(__webpack_require__, /*! ./components/patient/home/home.component */ 1139)).then(m => m.HomeComponent)
  }]
}, {
  path: "professional",
  canActivate: [_guards_auth_guard__WEBPACK_IMPORTED_MODULE_0__.AuthGuard, _guards_role_guard__WEBPACK_IMPORTED_MODULE_1__.roleGuard],
  data: {
    role: "PROFESSIONAL"
  },
  children: [{
    path: "dashboard",
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_components_professional_dashboard_dashboard_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./components/professional/dashboard/dashboard.component */ 9333)).then(m => m.ProfessionalDashboardComponent)
  }, {
    path: "patients",
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("common"), __webpack_require__.e("src_app_components_professional_patients_patients_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./components/professional/patients/patients.component */ 3931)).then(m => m.PatientsComponent)
  }, {
    path: "patient/:id",
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_components_professional_patient-detail_patient-detail_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./components/professional/patient-detail/patient-detail.component */ 8077)).then(m => m.PatientDetailComponent)
  }, {
    path: "appointments",
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("common"), __webpack_require__.e("src_app_components_professional_appointments_appointments_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./components/professional/appointments/appointments.component */ 2411)).then(m => m.ProfessionalAppointmentsComponent)
  }, {
    path: "alerts",
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_components_professional_alerts_alerts_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./components/professional/alerts/alerts.component */ 6509)).then(m => m.AlertsComponent)
  }]
}, {
  path: "admin",
  canActivate: [_guards_auth_guard__WEBPACK_IMPORTED_MODULE_0__.AuthGuard, _guards_role_guard__WEBPACK_IMPORTED_MODULE_1__.roleGuard],
  data: {
    role: "ADMIN"
  },
  children: [{
    path: "dashboard",
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_components_admin_dashboard_dashboard_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./components/admin/dashboard/dashboard.component */ 8561)).then(m => m.AdminDashboardComponent)
  }, {
    path: "users",
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("common"), __webpack_require__.e("src_app_components_admin_users_users_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./components/admin/users/users.component */ 725)).then(m => m.UsersComponent)
  }, {
    path: "verify-professionals",
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_components_admin_verify-professionals_verify-professionals_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./components/admin/verify-professionals/verify-professionals.component */ 6179)).then(m => m.VerifyProfessionalsComponent)
  }]
}, {
  path: "**",
  redirectTo: "/login"
}];

/***/ }),

/***/ 1620:
/*!**************************************!*\
  !*** ./src/app/guards/auth.guard.ts ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthGuard: () => (/* binding */ AuthGuard)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 5072);


class AuthGuard {
  constructor(router) {
    this.router = router;
  }
  canActivate(route, state) {
    const token = localStorage.getItem("token");
    if (token) return true;
    return this.router.createUrlTree(["/login"]);
  }
  static {
    this.ɵfac = function AuthGuard_Factory(t) {
      return new (t || AuthGuard)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_1__.Router));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({
      token: AuthGuard,
      factory: AuthGuard.ɵfac,
      providedIn: "root"
    });
  }
}

/***/ }),

/***/ 5458:
/*!**************************************!*\
  !*** ./src/app/guards/role.guard.ts ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   roleGuard: () => (/* binding */ roleGuard)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _services_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../services/auth.service */ 4796);



const roleGuard = route => {
  const authService = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_services_auth_service__WEBPACK_IMPORTED_MODULE_0__.AuthService);
  const router = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router);
  const requiredRole = route.data["role"];
  if (authService.hasRole(requiredRole)) {
    return true;
  }
  router.navigate(["/login"]);
  return false;
};

/***/ }),

/***/ 472:
/*!**************************************************!*\
  !*** ./src/app/interceptors/auth.interceptor.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   authInterceptor: () => (/* binding */ authInterceptor)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _services_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../services/auth.service */ 4796);


const authInterceptor = (req, next) => {
  const authService = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_services_auth_service__WEBPACK_IMPORTED_MODULE_0__.AuthService);
  const token = authService.getToken();
  if (token) {
    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(cloned);
  }
  return next(req);
};

/***/ }),

/***/ 3873:
/*!**************************************!*\
  !*** ./src/app/models/user.model.ts ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UserRole: () => (/* binding */ UserRole)
/* harmony export */ });
var UserRole;
(function (UserRole) {
  UserRole["PATIENT"] = "PATIENT";
  UserRole["PROFESSIONAL"] = "PROFESSIONAL";
  UserRole["ADMIN"] = "ADMIN";
})(UserRole || (UserRole = {}));

/***/ }),

/***/ 4796:
/*!******************************************!*\
  !*** ./src/app/services/auth.service.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthService: () => (/* binding */ AuthService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 5797);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 3942);
/* harmony import */ var _models_user_model__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../models/user.model */ 3873);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 5072);





class AuthService {
  constructor(http, router) {
    this.http = http;
    this.router = router;
    this.apiUrl = "http://localhost:8080/api/auth";
    this.currentUserSubject = new rxjs__WEBPACK_IMPORTED_MODULE_1__.BehaviorSubject(null);
    this.currentUser$ = this.currentUserSubject.asObservable();
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      this.currentUserSubject.next(JSON.parse(storedUser));
    }
  }
  register(request) {
    // Modo demo - simular registro exitoso
    const mockResponse = {
      token: 'demo-token-' + Date.now(),
      userId: Math.floor(Math.random() * 1000),
      email: request.email,
      firstName: request.firstName,
      lastName: request.lastName,
      role: request.role,
      isVerified: true
    };
    // Simular delay de red
    return new rxjs__WEBPACK_IMPORTED_MODULE_2__.Observable(observer => {
      setTimeout(() => {
        localStorage.setItem("token", mockResponse.token);
        localStorage.setItem("currentUser", JSON.stringify(mockResponse));
        this.currentUserSubject.next(mockResponse);
        observer.next(mockResponse);
        observer.complete();
      }, 1000);
    });
  }
  login(request) {
    // Modo demo - simular login exitoso
    const mockResponse = {
      token: 'demo-token-' + Date.now(),
      userId: Math.floor(Math.random() * 1000),
      email: request.email,
      firstName: 'Usuario',
      lastName: 'Demo',
      role: _models_user_model__WEBPACK_IMPORTED_MODULE_0__.UserRole.PATIENT,
      isVerified: true
    };
    // Simular delay de red
    return new rxjs__WEBPACK_IMPORTED_MODULE_2__.Observable(observer => {
      setTimeout(() => {
        localStorage.setItem("token", mockResponse.token);
        localStorage.setItem("currentUser", JSON.stringify(mockResponse));
        this.currentUserSubject.next(mockResponse);
        observer.next(mockResponse);
        observer.complete();
      }, 1000);
    });
  }
  logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("currentUser");
    this.currentUserSubject.next(null);
    this.router.navigate(["/login"]);
  }
  verifyEmail(token) {
    return this.http.get(`${this.apiUrl}/verify?token=${token}`, {
      responseType: "text"
    });
  }
  forgotPassword(email) {
    return this.http.post(`${this.apiUrl}/forgot-password?email=${email}`, {}, {
      responseType: "text"
    });
  }
  resetPassword(token, newPassword) {
    return this.http.post(`${this.apiUrl}/reset-password?token=${token}&newPassword=${newPassword}`, {}, {
      responseType: "text"
    });
  }
  getToken() {
    return localStorage.getItem("token");
  }
  getCurrentUser() {
    const stored = localStorage.getItem("currentUser");
    if (stored) return JSON.parse(stored);
    return null;
  }
  isAuthenticated() {
    return !!this.getToken();
  }
  hasRole(role) {
    const user = this.getCurrentUser();
    return user?.role === role;
  }
  static {
    this.ɵfac = function AuthService_Factory(t) {
      return new (t || AuthService)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_4__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_5__.Router));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({
      token: AuthService,
      factory: AuthService.ɵfac,
      providedIn: "root"
    });
  }
}

/***/ }),

/***/ 4429:
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/platform-browser */ 436);
/* harmony import */ var _app_app_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app/app.component */ 92);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/platform-browser/animations */ 3835);
/* harmony import */ var _app_app_routes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./app/app.routes */ 2181);
/* harmony import */ var _app_interceptors_auth_interceptor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./app/interceptors/auth.interceptor */ 472);







(0,_angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__.bootstrapApplication)(_app_app_component__WEBPACK_IMPORTED_MODULE_0__.AppComponent, {
  providers: [(0,_angular_router__WEBPACK_IMPORTED_MODULE_4__.provideRouter)(_app_app_routes__WEBPACK_IMPORTED_MODULE_1__.routes), (0,_angular_common_http__WEBPACK_IMPORTED_MODULE_5__.provideHttpClient)((0,_angular_common_http__WEBPACK_IMPORTED_MODULE_5__.withInterceptors)([_app_interceptors_auth_interceptor__WEBPACK_IMPORTED_MODULE_2__.authInterceptor])), (0,_angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_6__.provideAnimations)()]
}).catch(err => console.error(err));

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, ["vendor"], () => (__webpack_exec__(4429)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=main.js.map