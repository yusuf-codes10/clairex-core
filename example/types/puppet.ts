/**
 * The Puppet resource.
 *
 * ClaireX keeps types and validation as two explicit declarations:
 * this type is the compile-time shape, `puppetValidator` is the runtime shape.
 */
export type Puppet = {
  id: number;
  name: string;
  color: string;
  species: string;
  catchphrase: string;
};
