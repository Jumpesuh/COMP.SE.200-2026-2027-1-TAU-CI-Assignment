import { expect } from 'chai';

import filter from '../src/filter.js';



describe('filter', () => {

  const products = [

    { name: 'Pear', category: 'Fruit', price: 3.5, allergens: [] },

    { name: 'Pear jam', category: 'Jam', price: 5.0, allergens: [] },

    { name: 'Date bar', category: 'Candy', price: 2.0, allergens: ['date'] },

    { name: 'Choco bar', category: 'Candy', price: 2.0, allergens: [] }

  ];



  it('filters products by category and max price', () => {

    const result = filter(products, (p) => p.category === 'Fruit' && p.price <= 4);

    expect(result).to.deep.equal([

      { name: 'Pear', category: 'Fruit', price: 3.5, allergens: [] }

    ]);

  });



  it('filters out products containing a specific allergen', () => {

    const result = filter(products, (p) => p.category === 'Candy' && !p.allergens.includes('date'));

    expect(result).to.deep.equal([

      { name: 'Choco bar', category: 'Candy', price: 2.0, allergens: [] }

    ]);

  });



  it('returns empty array when no items match the filter', () => {

    const result = filter(products, (p) => p.price > 100);

    expect(result).to.deep.equal([]);

  });



  it('handles null or empty input array gracefully', () => {

    expect(filter(null, () => true)).to.deep.equal([]);

    expect(filter([], () => true)).to.deep.equal([]);

  });

});
