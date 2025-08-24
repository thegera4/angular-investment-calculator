import { Injectable } from "@angular/core";
import { InvestmentInput } from "./investment-input.model";
import { InvestmentResult } from "./investment-results/investment-result.model";

@Injectable({ providedIn: 'root' })
export class InvestmentService {
  resultData?: InvestmentResult[] = [];

  /**
   * Calculates the investment results based on the provided input data.
   * @param data The investment input data.
   */
  calculateInvestmentResults(data: InvestmentInput) {
    const annualData: InvestmentResult[] = [];
    let investmentValue = data.initialInvestment;

    for (let i = 0; i < data.duration; i++) {
      const year = i + 1;
      const interestEarnedInYear = investmentValue * (data.expectedReturn / 100);
      investmentValue += interestEarnedInYear + data.annualInvestment;
      const totalInterest =
        investmentValue - data.annualInvestment * year - data.initialInvestment;
      annualData.push({
        year: year,
        interest: interestEarnedInYear,
        valueEndOfYear: investmentValue,
        annualInvestment: data.annualInvestment,
        totalInterest: totalInterest,
        totalAmountInvested: data.initialInvestment + data.annualInvestment * year,
      });
    }

    this.resultData = annualData;
  }

}