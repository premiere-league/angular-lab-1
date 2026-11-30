import { isDevMode, importProvidersFrom } from "@angular/core";


import { provideHttpClient, withXhr, withInterceptorsFromDi, withInterceptors } from "@angular/common/http";
import { BrowserModule, bootstrapApplication } from "@angular/platform-browser";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ToastrModule } from "ngx-toastr";
import { ServiceWorkerModule } from "@angular/service-worker";
import { AppComponent } from "./app/app.component";
import { provideRouter, withComponentInputBinding } from "@angular/router";
import { routes } from "./app/app-routing.module";
import { authInterceptor } from "./app/auth/interceptors/auth.interceptor";


bootstrapApplication(AppComponent, {
    providers: [
        importProvidersFrom(BrowserModule, FormsModule,
        ToastrModule.forRoot(), // ToastrModule added
         ReactiveFormsModule, ServiceWorkerModule.register("ngsw-worker.js", {
            enabled: !isDevMode(),
            // Register the ServiceWorker as soon as the application is stable
            // or after 30 seconds (whichever comes first).
            registrationStrategy: "registerWhenStable:30000",
        })),
        provideRouter(routes, withComponentInputBinding()),
        provideHttpClient(
          withXhr(),
          withInterceptorsFromDi(),
          withInterceptors([authInterceptor])),
    ]
})
  .catch(err => console.error(err));
