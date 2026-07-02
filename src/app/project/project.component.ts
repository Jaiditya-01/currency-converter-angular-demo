import { Component } from '@angular/core';

interface CurrencyOption {
  code: string;
  name: string;
}

@Component({
  selector: 'app-project',
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.css']
})
export class ProjectComponent {
  output = '';

  currencyOptions: CurrencyOption[] = [
    { code: 'USD', name: 'United States Dollar' },
    { code: 'EUR', name: 'Euro' },
    { code: 'GBP', name: 'British Pound Sterling' },
    { code: 'AUD', name: 'Australian Dollar' },
    { code: 'CAD', name: 'Canadian Dollar' },
    { code: 'CHF', name: 'Swiss Franc' },
    { code: 'CNY', name: 'Chinese Yuan' },
    { code: 'JPY', name: 'Japanese Yen' },
    { code: 'SGD', name: 'Singapore Dollar' },
    { code: 'AED', name: 'United Arab Emirates Dirham' },
    { code: 'SAR', name: 'Saudi Riyal' },
    { code: 'BHD', name: 'Bahraini Dinar' },
    { code: 'PKR', name: 'Pakistani Rupee' },
    { code: 'BDT', name: 'Bangladeshi Taka' },
    { code: 'NPR', name: 'Nepalese Rupee' }
  ];

  private readonly rates: Record<string, number> = {
    USD: 83.25,
    EUR: 90.10,
    GBP: 104.25,
    AUD: 54.20,
    CAD: 61.10,
    CHF: 94.70,
    CNY: 11.80,
    JPY: 0.57,
    SGD: 61.90,
    AED: 22.70,
    SAR: 22.25,
    BHD: 221.20,
    PKR: 0.22,
    BDT: 0.77,
    NPR: 0.54
  };

  convertCurrency(amount: string, currency: string): void {
    const value = parseFloat(amount);

    if (Number.isNaN(value) || value < 0) {
      this.output = 'Enter a valid positive number';
      return;
    }

    const rate = this.rates[currency];

    if (!rate) {
      this.output = 'Unknown currency';
      return;
    }

    this.output = (value * rate).toFixed(2);
  }
}
