import { expect } from 'chai';

import chunk from '../src/chunk.js';



describe('chunk', () => {

  const searchResults = ['Pear 1', 'Pear 2', 'Pear 3', 'Pear 4', 'Pear 5'];



  it('splits search results into pages of specified size', () => {

    expect(chunk(searchResults, 2)).to.deep.equal([

      ['Pear 1', 'Pear 2'],

      ['Pear 3', 'Pear 4'],

      ['Pear 5']

    ]);

  });



  it('defaults to chunk size of 1 when size parameter is omitted', () => {

    expect(chunk(['Apple', 'Banana'])).to.deep.equal([['Apple'], ['Banana']]);

  });



  it('returns single chunk when size is larger than array length', () => {

    expect(chunk(['Apple', 'Banana'], 5)).to.deep.equal([['Apple', 'Banana']]);

  });



  it('returns empty array when size is 0 or negative', () => {

    expect(chunk(searchResults, 0)).to.deep.equal([]);

    expect(chunk(searchResults, -2)).to.deep.equal([]);

  });



  it('returns empty array for empty or null input array', () => {

    expect(chunk([], 3)).to.deep.equal([]);

    expect(chunk(null, 3)).to.deep.equal([]);

  });

});
