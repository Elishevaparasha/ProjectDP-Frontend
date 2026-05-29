import { Component, OnInit } from '@angular/core';
import { DatabaseService } from './services/database.service';
import { Column, Schema, Row, OperatorCondition } from './models/database.models';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  tables: string[] = [];
  selectedTable: string = '';
  newTableName: string = '';
  newColumns: Column[] = [];
  currentSchema: Schema | null = null;
  newRowValues: any = {};
  queryResults: Row[] = [];
  logs: string[] = [];

  queryColumn: string = '';
  queryOperator: '=' | '>' | '<' = '=';
  queryValue: any = '';

  updateColumn: string = '';
  updateValue: any = '';
  updateNewColumn: string = '';
  updateNewValue: any = '';

  deleteColumn: string = '';
  deleteValue: any = '';

  cloneTableName: string = '';

  constructor(private dbService: DatabaseService) {}

  ngOnInit() {
    this.loadTables();
  }

  loadTables() {
    this.dbService.getTables().subscribe({
      next: (tables) => this.tables = tables,
      error: (err) => this.addLog('Error loading tables: ' + err.message)
    });
  }

  addColumn() {
    this.newColumns.push({ name: '', dataType: 'String' });
  }

  removeColumn(index: number) {
    this.newColumns.splice(index, 1);
  }

  createTable() {
    const schema: Schema = { columns: this.newColumns };
    this.dbService.createTable(this.newTableName, schema).subscribe({
      next: () => {
        this.addLog(`Table '${this.newTableName}' created`);
        this.loadTables();
        this.newTableName = '';
        this.newColumns = [];
      },
      error: (err) => this.addLog('Error: ' + err.message)
    });
  }

  onTableSelect() {
    this.dbService.query(this.selectedTable).subscribe({
      next: (rows) => {
        if (rows.length > 0) {
          const cols = Object.keys(rows[0].values).map(name => ({
            name,
            dataType: typeof rows[0].values[name] === 'number' ? 'Int' : 
                     typeof rows[0].values[name] === 'boolean' ? 'Bool' : 'String'
          } as Column));
          this.currentSchema = { columns: cols };
        }
        this.queryResults = rows;
      },
      error: (err) => this.addLog('Error: ' + err.message)
    });
  }

  insertRow() {
    const row: Row = { values: { ...this.newRowValues } };
    this.dbService.insert(this.selectedTable, row).subscribe({
      next: () => {
        this.addLog(`Row inserted into '${this.selectedTable}'`);
        this.newRowValues = {};
        this.onTableSelect();
      },
      error: (err) => this.addLog('Error: ' + err.message)
    });
  }

  executeQuery() {
    const condition: OperatorCondition = {
      type: 'operator',
      columnName: this.queryColumn,
      operator: this.queryOperator,
      value: this.queryValue
    };
    this.dbService.query(this.selectedTable, condition).subscribe({
      next: (rows) => {
        this.queryResults = rows;
        this.addLog(`Query executed: ${rows.length} rows found`);
      },
      error: (err) => this.addLog('Error: ' + err.message)
    });
  }

  updateRows() {
    const condition: OperatorCondition = {
      type: 'operator',
      columnName: this.updateColumn,
      operator: '=',
      value: this.updateValue
    };
    const newValues = { [this.updateNewColumn]: this.updateNewValue };
    this.dbService.update(this.selectedTable, condition, newValues).subscribe({
      next: (rows) => {
        this.addLog(`${rows.length} rows updated`);
        this.onTableSelect();
      },
      error: (err) => this.addLog('Error: ' + err.message)
    });
  }

  deleteRows() {
    const condition: OperatorCondition = {
      type: 'operator',
      columnName: this.deleteColumn,
      operator: '=',
      value: this.deleteValue
    };
    this.dbService.delete(this.selectedTable, condition).subscribe({
      next: (rows) => {
        this.addLog(`${rows.length} rows deleted`);
        this.onTableSelect();
      },
      error: (err) => this.addLog('Error: ' + err.message)
    });
  }

  cloneTable() {
    this.dbService.cloneTable(this.selectedTable, this.cloneTableName).subscribe({
      next: () => {
        this.addLog(`Table '${this.selectedTable}' cloned to '${this.cloneTableName}'`);
        this.loadTables();
        this.cloneTableName = '';
      },
      error: (err) => this.addLog('Error: ' + err.message)
    });
  }

  addLog(message: string) {
    this.logs.unshift(`[${new Date().toLocaleTimeString()}] ${message}`);
  }
}
