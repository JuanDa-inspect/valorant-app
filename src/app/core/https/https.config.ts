import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { errorInterceptor } from './interceptors/error.interceptor';

export function provideAppHttp(): EnvironmentProviders {
  return makeEnvironmentProviders([provideHttpClient(withInterceptors([errorInterceptor]))]);
}
