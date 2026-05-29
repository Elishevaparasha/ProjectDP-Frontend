export interface Column {
  name: string;
  dataType: 'String' | 'Int' | 'Bool';
}

export interface Schema {
  columns: Column[];
}

export interface Row {
  values: { [key: string]: any };
}

export interface Table {
  name: string;
  schema: Schema;
  rows: Row[];
}

export interface ICondition {
  type: 'operator' | 'and' | 'or';
}

export interface OperatorCondition extends ICondition {
  type: 'operator';
  columnName: string;
  operator: '=' | '>' | '<';
  value: any;
}

export interface AndCondition extends ICondition {
  type: 'and';
  conditions: ICondition[];
}

export interface OrCondition extends ICondition {
  type: 'or';
  conditions: ICondition[];
}
