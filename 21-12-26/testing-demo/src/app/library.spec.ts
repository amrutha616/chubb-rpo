import { TestBed } from '@angular/core/testing';
import { Library } from './library';

describe('Library', () => {

  let service: Library;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Library);
  });

  // Test 1: Check initial book count
  it('should have 50 books initially', () => {
    expect(service.getAvailableBooks()).toBe(50);
  });

  // Test 2: Add 10 books
  it('should add 10 books', () => {
    service.addBooks(10);
    expect(service.getAvailableBooks()).toBe(60);
  });

  // Test 3: Borrow 5 books
  it('should borrow 5 books', () => {
    service.borrowBooks(5);
    expect(service.getAvailableBooks()).toBe(45);
  });

  // Test 4: Attempt to borrow 60 books
  it('should reject borrowing 60 books', () => {
    service.borrowBooks(60);
    expect(service.getAvailableBooks()).toBe(50);
  });

  // Test 5: Borrow 10 books and return 5
  it('should borrow 10 books and return 5', () => {
    service.borrowBooks(10);
    service.returnBooks(5);
    expect(service.getAvailableBooks()).toBe(45);
  });

  // Test 6: Check availability of 20 books
  it('should return true for 20 books', () => {
    expect(service.isAvailable(20)).toBe(true);
  });

  // Test 7: Check availability of 100 books
  it('should return false for 100 books', () => {
    expect(service.isAvailable(100)).toBe(false);
  });

  // Test 8: Attempt to add negative quantity
  it('should reject negative quantity', () => {
    service.addBooks(-10);
    expect(service.getAvailableBooks()).toBe(50);
  });

});