import { expect } from 'chai';

import reduce from '../src/reduce.js';



describe('reduce', () => {

  const cart = [

    { name: 'Pear box', price: 3.75, quantity: 4 },

    { name: 'Peanut butter', price: 3.00, quantity: 2 }

  ];



  it('sums up total shopping cart price with initial accumulator', () => {

    const total = reduce(cart, (sum, item) => sum + item.price * item.quantity, 0);

    expect(total).to.equal(21);

  });



  it('counts total number of items in cart', () => {

    const count = reduce(cart, (sum, item) => sum + item.quantity, 0);

    expect(count).to.equal(6);

  });



  it('uses first element as accumulator when initial value is omitted', () => {

    const sum = reduce([10, 20, 5], (acc, n) => acc + n);

    expect(sum).to.equal(35);

  });



  it('reduces object properties into a single result', () => {

    const prices = { pear: 3.5, banana: 3.0, jam: 12.2 };

    const total = reduce(prices, (sum, val) => sum + val, 0);

    expect(total).to.be.closeTo(18.7, 0.001);

  });



  it('returns initial accumulator for empty array', () => {

    expect(reduce([], (sum, n) => sum + n, 0)).to.equal(0);

  });



  it('handles null or undefined collection without crashing', () => {

    expect(reduce(null, (sum, n) => sum + n, 0)).to.equal(0);

    expect(reduce(undefined, (sum, n) => sum + n, 10)).to.equal(10);

  });

});
