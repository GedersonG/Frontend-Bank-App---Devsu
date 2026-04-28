import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Pagination } from './pagination';

describe('Pagination', () => {
  let component: Pagination;
  let fixture: ComponentFixture<Pagination>;

  // 📌 Función auxiliar para setear TODOS los inputs requeridos
  const setupPagination = (
    currentPage: number,
    totalPages: number,
    totalElements: number,
    pageSize: number,
    itemLabel: string = 'clientes'
  ) => {
    fixture.componentRef.setInput('currentPage', currentPage);
    fixture.componentRef.setInput('totalPages', totalPages);
    fixture.componentRef.setInput('totalElements', totalElements);
    fixture.componentRef.setInput('pageSize', pageSize);
    fixture.componentRef.setInput('itemLabel', itemLabel);
    fixture.detectChanges(); // Ahora sí, detecta cambios con todos los valores
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pagination],
    }).compileComponents();

    fixture = TestBed.createComponent(Pagination);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    // ✅ Todos los inputs se proveen juntos
    setupPagination(0, 1, 0, 10);
    expect(component).toBeTruthy();
  });

  it('should calculate start and end items correctly', () => {
    setupPagination(0, 3, 25, 10);
    expect(component.getStartItem()).toBe(1);
    expect(component.getEndItem()).toBe(10);
  });

  it('should emit pageChange when goToPage is called', () => {
    setupPagination(0, 5, 50, 10);
    const emitSpy = spyOn(component.pageChange, 'emit');
    component.goToPage(2);
    expect(emitSpy).toHaveBeenCalledWith(2);
  });

  it('should not emit pageChange when page is same', () => {
    setupPagination(2, 5, 50, 10);
    const emitSpy = spyOn(component.pageChange, 'emit');
    component.goToPage(2);
    expect(emitSpy).not.toHaveBeenCalled();
  });

  it('should not emit pageChange when page is out of range', () => {
    setupPagination(0, 5, 50, 10);
    const emitSpy = spyOn(component.pageChange, 'emit');
    component.goToPage(10);
    expect(emitSpy).not.toHaveBeenCalled();

    component.goToPage(-1);
    expect(emitSpy).not.toHaveBeenCalled();
  });

  it('should return correct page numbers for display', () => {
    setupPagination(2, 5, 50, 10);
    const pages = component.getPages();
    expect(pages).toEqual([0, 1, 2, 3, 4]);
  });
});
