import { expect } from 'chai';

import words from '../src/words.js';



describe('words', () => {

  it('splits comma-separated ingredient list into individual words', () => {

    expect(words('blueberries, water, sugar')).to.deep.equal([

      'blueberries',

      'water',

      'sugar'

    ]);

  });



  it('splits multi-term search query into words', () => {

    expect(words('organic peanut butter')).to.deep.equal([

      'organic',

      'peanut',

      'butter'

    ]);

  });



  it('splits camelCase and Unicode strings properly', () => {

    expect(words('blueberryJam')).to.deep.equal(['blueberry', 'Jam']);

    expect(words('mämmikoura & jäätelö')).to.deep.equal(['mämmikoura', 'jäätelö']);

  });



  it('supports custom regex pattern matching', () => {

    expect(words('pear, banana & apple', /[^, ]+/g)).to.deep.equal([

      'pear',

      'banana',

      '&',

      'apple'

    ]);

  });



  it('returns empty array for empty string or string with only punctuation', () => {

    expect(words('')).to.deep.equal([]);

    expect(words('---, ...')).to.deep.equal([]);

  });

});
