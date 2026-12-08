import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { AppModule } from '../app.module';
import { ValueComponent } from './value.component';
describe('ValueComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();
  });
  it('renders values returned by the API', () => {
    const fixture = TestBed.createComponent(ValueComponent);
    fixture.detectChanges();
    const http = TestBed.inject(HttpTestingController);
    http.expectOne('http://localhost:5000/api/values').flush([{id: 2, name: 'Second'}]);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('2 - Second');
    http.verify();
  });
});
