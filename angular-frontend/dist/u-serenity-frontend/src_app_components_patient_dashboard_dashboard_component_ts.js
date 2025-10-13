"use strict";
(self["webpackChunku_serenity_frontend"] = self["webpackChunku_serenity_frontend"] || []).push([["src_app_components_patient_dashboard_dashboard_component_ts"],{

/***/ 2315:
/*!*********************************************************************!*\
  !*** ./src/app/components/patient/dashboard/dashboard.component.ts ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardComponent: () => (/* binding */ DashboardComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var lucide_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! lucide-angular */ 4284);
/* harmony import */ var _shared_appointment_card_appointment_card_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../shared/appointment-card/appointment-card.component */ 4745);
/* harmony import */ var _shared_bottom_navigation_bottom_navigation_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../shared/bottom-navigation/bottom-navigation.component */ 4091);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _services_auth_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../services/auth.service */ 4796);
/* harmony import */ var _services_appointment_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../services/appointment.service */ 547);
/* harmony import */ var _services_emotion_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../services/emotion.service */ 1659);
/* harmony import */ var _services_phq9_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../services/phq9.service */ 796);











function DashboardComponent_app_appointment_card_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "app-appointment-card", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("onModify", function DashboardComponent_app_appointment_card_21_Template_app_appointment_card_onModify_0_listener() {
      const appointment_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r2.onModifyAppointment(appointment_r2));
    })("onCancel", function DashboardComponent_app_appointment_card_21_Template_app_appointment_card_onCancel_0_listener() {
      const appointment_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r2.onCancelAppointment(appointment_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const appointment_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("professionalName", appointment_r2.professionalName)("date", appointment_r2.date)("time", appointment_r2.time)("status", appointment_r2.status);
  }
}
function DashboardComponent_div_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 18)(1, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](2, "svg", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](3, "path", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](4, "h3", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](5, "No tienes citas programadas");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](6, "p", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](7, " Cuando tengas citas programadas, aparecer\u00E1n aqu\u00ED ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
}
class DashboardComponent {
  constructor(authService, appointmentService, emotionService, phq9Service) {
    this.authService = authService;
    this.appointmentService = appointmentService;
    this.emotionService = emotionService;
    this.phq9Service = phq9Service;
    this.upcomingAppointments = [];
    this.recentEmotions = [];
    this.latestSurvey = null;
    this.loading = true;
    this.userName = '';
    // Icons
    this.Plus = lucide_angular__WEBPACK_IMPORTED_MODULE_7__.Plus;
    this.User = lucide_angular__WEBPACK_IMPORTED_MODULE_7__.User;
    // Mock data for demonstration
    this.mockAppointments = [{
      professionalName: "Dra. María García",
      date: "Viernes, 4 de octubre",
      time: "10:30 AM",
      status: "Confirmada"
    }, {
      professionalName: "Dr. Carlos Rodríguez",
      date: "Lunes, 7 de octubre",
      time: "2:00 PM",
      status: "Pendiente"
    }, {
      professionalName: "Dra. Ana López",
      date: "Miércoles, 9 de octubre",
      time: "4:15 PM",
      status: "Confirmada"
    }, {
      professionalName: "Dr. Luis Martínez",
      date: "Viernes, 11 de octubre",
      time: "11:00 AM",
      status: "Reagendada"
    }];
  }
  ngOnInit() {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.userName = `${user.firstName} ${user.lastName}`;
      this.loadDashboardData(user.userId);
    }
  }
  onScheduleAppointment() {
    // Navigate to schedule appointment or open modal
    console.log('Schedule appointment clicked');
  }
  onModifyAppointment(appointment) {
    console.log('Modify appointment:', appointment);
  }
  onCancelAppointment(appointment) {
    console.log('Cancel appointment:', appointment);
  }
  loadDashboardData(patientId) {
    this.appointmentService.getPatientAppointments(patientId).subscribe({
      next: appointments => {
        this.upcomingAppointments = appointments.filter(apt => apt.status === "SCHEDULED" && new Date(apt.scheduledAt) > new Date()).slice(0, 3);
      }
    });
    this.emotionService.getPatientEntries(patientId).subscribe({
      next: emotions => {
        this.recentEmotions = emotions.slice(0, 5);
        this.loading = false;
      }
    });
    this.phq9Service.getLatestSurvey(patientId).subscribe({
      next: survey => {
        this.latestSurvey = survey;
      },
      error: () => {
        this.latestSurvey = null;
      }
    });
  }
  getEmotionColor(intensity) {
    if (intensity <= 3) return "text-red-600";
    if (intensity <= 6) return "text-yellow-600";
    return "text-green-600";
  }
  getSeverityColor(severity) {
    switch (severity) {
      case "NONE":
        return "bg-green-100 text-green-800";
      case "MILD":
        return "bg-yellow-100 text-yellow-800";
      case "MODERATE":
        return "bg-orange-100 text-orange-800";
      case "MODERATELY_SEVERE":
        return "bg-red-100 text-red-800";
      case "SEVERE":
        return "bg-red-200 text-red-900";
      default:
        return "bg-gray-100 text-gray-800";
    }
  }
  formatDate(date) {
    return new Date(date).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }
  static {
    this.ɵfac = function DashboardComponent_Factory(t) {
      return new (t || DashboardComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_services_auth_service__WEBPACK_IMPORTED_MODULE_2__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_services_appointment_service__WEBPACK_IMPORTED_MODULE_3__.AppointmentService), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_services_emotion_service__WEBPACK_IMPORTED_MODULE_4__.EmotionService), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_services_phq9_service__WEBPACK_IMPORTED_MODULE_5__.Phq9Service));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineComponent"]({
      type: DashboardComponent,
      selectors: [["app-dashboard"]],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵStandaloneFeature"]],
      decls: 24,
      vars: 4,
      consts: [[1, "min-h-screen", "bg-gray-50", "pb-20"], [1, "bg-gradient-to-r", "from-purple-500", "to-purple-700", "px-4", "py-6", "rounded-b-2xl"], [1, "flex", "items-center", "mb-4"], ["src", "assets/logo.png", "alt", "U-Serenity Logo", 1, "w-8", "h-8", "mr-3", "bg-white", "rounded-full", "p-1"], [1, "text-white", "text-lg", "font-medium"], [1, "text-white", "mb-1", "text-lg", "font-medium"], [1, "text-sm", "text-purple-100"], [1, "px-4", "py-6"], [1, "flex", "items-center", "justify-between", "mb-6"], [1, "text-gray-900", "mb-1", "text-lg", "font-medium"], [1, "text-sm", "text-gray-600"], [1, "bg-purple-600", "hover:bg-purple-700", "text-white", "rounded-full", "w-12", "h-12", "p-0", "flex", "items-center", "justify-center", "transition-colors", "duration-200", 3, "click"], [1, "w-5", "h-5", 3, "name"], [1, "space-y-4"], [3, "professionalName", "date", "time", "status", "onModify", "onCancel", 4, "ngFor", "ngForOf"], ["class", "text-center py-12", 4, "ngIf"], ["activeScreen", "dashboard"], [3, "onModify", "onCancel", "professionalName", "date", "time", "status"], [1, "text-center", "py-12"], [1, "w-16", "h-16", "bg-purple-100", "rounded-full", "flex", "items-center", "justify-center", "mx-auto", "mb-4"], ["fill", "none", "stroke", "currentColor", "viewBox", "0 0 24 24", 1, "w-8", "h-8", "text-purple-600"], ["stroke-linecap", "round", "stroke-linejoin", "round", "stroke-width", "2", "d", "M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4h3a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9a2 2 0 012-2h3z"], [1, "text-gray-900", "mb-2", "text-lg", "font-medium"], [1, "text-gray-600", "text-sm"]],
      template: function DashboardComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](3, "img", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](4, "h1", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](5, "U-Serenity");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](6, "div")(7, "h2", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](9, "p", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](10, "Aqu\u00ED tienes tus pr\u00F3ximas citas");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](11, "div", 7)(12, "div", 8)(13, "div")(14, "h3", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](15, "Pr\u00F3ximas citas");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](16, "p", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](17, " Gestiona tus citas de manera f\u00E1cil y r\u00E1pida ");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](18, "button", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function DashboardComponent_Template_button_click_18_listener() {
            return ctx.onScheduleAppointment();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](19, "lucide-icon", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](20, "div", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](21, DashboardComponent_app_appointment_card_21_Template, 1, 4, "app-appointment-card", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](22, DashboardComponent_div_22_Template, 8, 0, "div", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](23, "app-bottom-navigation", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"]("Bienvenido/a, ", ctx.userName, "");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](11);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("name", ctx.Plus);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngForOf", ctx.mockAppointments);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx.mockAppointments.length === 0);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_8__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_8__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_8__.NgIf, lucide_angular__WEBPACK_IMPORTED_MODULE_7__.LucideAngularModule, lucide_angular__WEBPACK_IMPORTED_MODULE_7__.LucideAngularComponent, _shared_appointment_card_appointment_card_component__WEBPACK_IMPORTED_MODULE_0__.AppointmentCardComponent, _shared_bottom_navigation_bottom_navigation_component__WEBPACK_IMPORTED_MODULE_1__.BottomNavigationComponent],
      styles: ["\n\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImRhc2hib2FyZC5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLHFDQUFxQyIsImZpbGUiOiJkYXNoYm9hcmQuY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIi8qIFRhaWx3aW5kIGNsYXNzZXMgYXJlIHVzZWQgaW5saW5lICovXHJcbiJdfQ== */\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvY29tcG9uZW50cy9wYXRpZW50L2Rhc2hib2FyZC9kYXNoYm9hcmQuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxxQ0FBcUM7O0FBRXJDLDRTQUE0UyIsInNvdXJjZXNDb250ZW50IjpbIi8qIFRhaWx3aW5kIGNsYXNzZXMgYXJlIHVzZWQgaW5saW5lICovXHJcbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
    });
  }
}

/***/ }),

/***/ 4745:
/*!**********************************************************************************!*\
  !*** ./src/app/components/shared/appointment-card/appointment-card.component.ts ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppointmentCardComponent: () => (/* binding */ AppointmentCardComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 316);




class AppointmentCardComponent {
  constructor() {
    this.professionalName = '';
    this.date = '';
    this.time = '';
    this.status = 'Pendiente';
    this.onModify = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.onCancel = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
  }
  getStatusColor(status) {
    switch (status) {
      case "Confirmada":
        return "bg-green-100 text-green-800";
      case "Pendiente":
        return "bg-yellow-100 text-yellow-800";
      case "Reagendada":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  }
  handleModify() {
    this.onModify.emit();
  }
  handleCancel() {
    this.onCancel.emit();
  }
  static {
    this.ɵfac = function AppointmentCardComponent_Factory(t) {
      return new (t || AppointmentCardComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: AppointmentCardComponent,
      selectors: [["app-appointment-card"]],
      inputs: {
        professionalName: "professionalName",
        date: "date",
        time: "time",
        status: "status"
      },
      outputs: {
        onModify: "onModify",
        onCancel: "onCancel"
      },
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵStandaloneFeature"]],
      decls: 20,
      vars: 5,
      consts: [[1, "bg-white", "rounded-xl", "shadow-sm", "border", "border-gray-100", "mb-4"], [1, "p-4"], [1, "flex", "justify-between", "items-start", "mb-3"], [1, "flex-1"], [1, "font-medium", "text-gray-900", "mb-1"], [1, "text-sm", "text-gray-600", "space-y-1"], [1, "px-2", "py-1", "rounded-full", "text-xs", "font-medium", "border-0", 3, "ngClass"], [1, "flex", "gap-2", "pt-3", "border-t", "border-gray-100"], [1, "flex-1", "text-xs", "border", "border-purple-200", "text-purple-700", "hover:bg-purple-50", "px-3", "py-2", "rounded-lg", "transition-colors", "duration-200", 3, "click"], [1, "flex-1", "text-xs", "border", "border-red-200", "text-red-700", "hover:bg-red-50", "px-3", "py-2", "rounded-lg", "transition-colors", "duration-200", 3, "click"], [1, "flex-1", "text-xs", "border", "border-gray-200", "text-gray-700", "hover:bg-gray-50", "px-3", "py-2", "rounded-lg", "transition-colors", "duration-200"]],
      template: function AppointmentCardComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "h3", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 5)(7, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "span", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](12);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](13, "div", 7)(14, "button", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function AppointmentCardComponent_Template_button_click_14_listener() {
            return ctx.handleModify();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](15, " Reagendar ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](16, "button", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function AppointmentCardComponent_Template_button_click_16_listener() {
            return ctx.handleCancel();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](17, " Cancelar ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](18, "button", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](19, " Detalles ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.professionalName);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.date);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.time);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngClass", ctx.getStatusColor(ctx.status));
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx.status, " ");
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_1__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_1__.NgClass],
      styles: ["\n\n.bg-green-100[_ngcontent-%COMP%] {\n  background-color: #dcfce7;\n}\n\n.text-green-800[_ngcontent-%COMP%] {\n  color: #166534;\n}\n\n.bg-yellow-100[_ngcontent-%COMP%] {\n  background-color: #fef3c7;\n}\n\n.text-yellow-800[_ngcontent-%COMP%] {\n  color: #92400e;\n}\n\n.bg-blue-100[_ngcontent-%COMP%] {\n  background-color: #dbeafe;\n}\n\n.text-blue-800[_ngcontent-%COMP%] {\n  color: #1e40af;\n}\n\n.bg-gray-100[_ngcontent-%COMP%] {\n  background-color: #f3f4f6;\n}\n\n.text-gray-800[_ngcontent-%COMP%] {\n  color: #1f2937;\n}\n\n\n\nbutton[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px);\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);\n}\n\n\n\n*[_ngcontent-%COMP%] {\n  transition: all 0.2s ease-in-out;\n}\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFwcG9pbnRtZW50LWNhcmQuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSw0QkFBNEI7QUFDNUI7RUFDRSx5QkFBeUI7QUFDM0I7O0FBRUE7RUFDRSxjQUFjO0FBQ2hCOztBQUVBO0VBQ0UseUJBQXlCO0FBQzNCOztBQUVBO0VBQ0UsY0FBYztBQUNoQjs7QUFFQTtFQUNFLHlCQUF5QjtBQUMzQjs7QUFFQTtFQUNFLGNBQWM7QUFDaEI7O0FBRUE7RUFDRSx5QkFBeUI7QUFDM0I7O0FBRUE7RUFDRSxjQUFjO0FBQ2hCOztBQUVBLHlCQUF5QjtBQUN6QjtFQUNFLDJCQUEyQjtFQUMzQix3Q0FBd0M7QUFDMUM7O0FBRUEsdUJBQXVCO0FBQ3ZCO0VBQ0UsZ0NBQWdDO0FBQ2xDIiwiZmlsZSI6ImFwcG9pbnRtZW50LWNhcmQuY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIi8qIEFwcG9pbnRtZW50IGNhcmQgc3R5bGVzICovXHJcbi5iZy1ncmVlbi0xMDAge1xyXG4gIGJhY2tncm91bmQtY29sb3I6ICNkY2ZjZTc7XHJcbn1cclxuXHJcbi50ZXh0LWdyZWVuLTgwMCB7XHJcbiAgY29sb3I6ICMxNjY1MzQ7XHJcbn1cclxuXHJcbi5iZy15ZWxsb3ctMTAwIHtcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmVmM2M3O1xyXG59XHJcblxyXG4udGV4dC15ZWxsb3ctODAwIHtcclxuICBjb2xvcjogIzkyNDAwZTtcclxufVxyXG5cclxuLmJnLWJsdWUtMTAwIHtcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZGJlYWZlO1xyXG59XHJcblxyXG4udGV4dC1ibHVlLTgwMCB7XHJcbiAgY29sb3I6ICMxZTQwYWY7XHJcbn1cclxuXHJcbi5iZy1ncmF5LTEwMCB7XHJcbiAgYmFja2dyb3VuZC1jb2xvcjogI2YzZjRmNjtcclxufVxyXG5cclxuLnRleHQtZ3JheS04MDAge1xyXG4gIGNvbG9yOiAjMWYyOTM3O1xyXG59XHJcblxyXG4vKiBCdXR0b24gaG92ZXIgZWZmZWN0cyAqL1xyXG5idXR0b246aG92ZXIge1xyXG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMXB4KTtcclxuICBib3gtc2hhZG93OiAwIDJweCA0cHggcmdiYSgwLCAwLCAwLCAwLjEpO1xyXG59XHJcblxyXG4vKiBTbW9vdGggdHJhbnNpdGlvbnMgKi9cclxuKiB7XHJcbiAgdHJhbnNpdGlvbjogYWxsIDAuMnMgZWFzZS1pbi1vdXQ7XHJcbn1cclxuIl19 */\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvY29tcG9uZW50cy9zaGFyZWQvYXBwb2ludG1lbnQtY2FyZC9hcHBvaW50bWVudC1jYXJkLmNvbXBvbmVudC5jc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsNEJBQTRCO0FBQzVCO0VBQ0UseUJBQXlCO0FBQzNCOztBQUVBO0VBQ0UsY0FBYztBQUNoQjs7QUFFQTtFQUNFLHlCQUF5QjtBQUMzQjs7QUFFQTtFQUNFLGNBQWM7QUFDaEI7O0FBRUE7RUFDRSx5QkFBeUI7QUFDM0I7O0FBRUE7RUFDRSxjQUFjO0FBQ2hCOztBQUVBO0VBQ0UseUJBQXlCO0FBQzNCOztBQUVBO0VBQ0UsY0FBYztBQUNoQjs7QUFFQSx5QkFBeUI7QUFDekI7RUFDRSwyQkFBMkI7RUFDM0Isd0NBQXdDO0FBQzFDOztBQUVBLHVCQUF1QjtBQUN2QjtFQUNFLGdDQUFnQztBQUNsQzs7QUFFQSx3Z0RBQXdnRCIsInNvdXJjZXNDb250ZW50IjpbIi8qIEFwcG9pbnRtZW50IGNhcmQgc3R5bGVzICovXHJcbi5iZy1ncmVlbi0xMDAge1xyXG4gIGJhY2tncm91bmQtY29sb3I6ICNkY2ZjZTc7XHJcbn1cclxuXHJcbi50ZXh0LWdyZWVuLTgwMCB7XHJcbiAgY29sb3I6ICMxNjY1MzQ7XHJcbn1cclxuXHJcbi5iZy15ZWxsb3ctMTAwIHtcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmVmM2M3O1xyXG59XHJcblxyXG4udGV4dC15ZWxsb3ctODAwIHtcclxuICBjb2xvcjogIzkyNDAwZTtcclxufVxyXG5cclxuLmJnLWJsdWUtMTAwIHtcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZGJlYWZlO1xyXG59XHJcblxyXG4udGV4dC1ibHVlLTgwMCB7XHJcbiAgY29sb3I6ICMxZTQwYWY7XHJcbn1cclxuXHJcbi5iZy1ncmF5LTEwMCB7XHJcbiAgYmFja2dyb3VuZC1jb2xvcjogI2YzZjRmNjtcclxufVxyXG5cclxuLnRleHQtZ3JheS04MDAge1xyXG4gIGNvbG9yOiAjMWYyOTM3O1xyXG59XHJcblxyXG4vKiBCdXR0b24gaG92ZXIgZWZmZWN0cyAqL1xyXG5idXR0b246aG92ZXIge1xyXG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMXB4KTtcclxuICBib3gtc2hhZG93OiAwIDJweCA0cHggcmdiYSgwLCAwLCAwLCAwLjEpO1xyXG59XHJcblxyXG4vKiBTbW9vdGggdHJhbnNpdGlvbnMgKi9cclxuKiB7XHJcbiAgdHJhbnNpdGlvbjogYWxsIDAuMnMgZWFzZS1pbi1vdXQ7XHJcbn1cclxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
    });
  }
}

/***/ })

}]);
//# sourceMappingURL=src_app_components_patient_dashboard_dashboard_component_ts.js.map