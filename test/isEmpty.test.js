import { expect } from 'chai';

import isEmpty from '../src/isEmpty.js';



describe('isEmpty', () => {

  it('returns true for empty shopping cart array and empty search string', () => {

    expect(isEmpty([])).to.be.true;

    expect(isEmpty('')).to.be.true;

  });



  it('returns false for non-empty array and non-empty string', () => {

    expect(isEmpty(['Banana'])).to.be.false;

    expect(isEmpty('Butterz')).to.be.false;

  });



  it('returns true for null and undefined inputs', () => {

    expect(isEmpty(null)).to.be.true;

    expect(isEmpty(undefined)).to.be.true;

  });



  it('returns true for empty object and false for object with properties', () => {

    expect(isEmpty({})).to.be.true;

    expect(isEmpty({ producer: "Bob's groceries" })).to.be.false;

  });



  it('handles Map and Set collections correctly', () => {

    expect(isEmpty(new Map())).to.be.true;

    expect(isEmpty(new Set(['date']))).to.be.false;

  });



  it('returns true for numbers and booleans (no enumerable properties)', () => {

    expect(isEmpty(0)).to.be.true;

    expect(isEmpty(true)).to.be.true;

  });

});
