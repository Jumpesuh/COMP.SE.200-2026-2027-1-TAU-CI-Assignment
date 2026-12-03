import { expect } from 'chai';

import toNumber from '../src/toNumber.js';



describe('toNumber', () => {

  it('converts valid decimal price string to number', () => {

    expect(toNumber('3.00')).to.equal(3);

    expect(toNumber('12.20')).to.equal(12.2);

  });



  it('trims leading and trailing whitespace from numeric string', () => {

    expect(toNumber('  4.50  ')).to.equal(4.5);

  });



  it('returns numbers unchanged', () => {

    expect(toNumber(15)).to.equal(15);

    expect(toNumber(-3.5)).to.equal(-3.5);

    expect(toNumber(0)).to.equal(0);

  });



  it('returns NaN for invalid non-numeric text input', () => {

    expect(toNumber('not-a-price')).to.be.NaN;

    expect(toNumber(undefined)).to.be.NaN;

  });



  it('returns 0 for null and empty string', () => {

    expect(toNumber(null)).to.equal(0);

    expect(toNumber('')).to.equal(0);

  });



  it('handles binary and octal string formats', () => {

    expect(toNumber('0b101')).to.equal(5);

    expect(toNumber('0o10')).to.equal(8);

  });



  it('returns NaN for Symbol input', () => {

    expect(toNumber(Symbol('price'))).to.be.NaN;

  });



  it('extracts numeric value from object using valueOf', () => {

    const priceObj = { valueOf: () => 9.99 };

    expect(toNumber(priceObj)).to.equal(9.99);

  });

});
