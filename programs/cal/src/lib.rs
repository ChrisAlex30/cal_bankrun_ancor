use anchor_lang::prelude::*;

declare_id!("9KyJTD1SGaDa5VNnGSheBFtQJV5jPD2vqpD9H2ooqKEV");

#[program]
pub mod cal {
    use super::*;

    pub fn add(_ctx: Context<EmptyCtx>, a: i64, b: i64) -> Result<()> {
        msg!("Add: {} + {} = {}", a, b, a + b);
        Ok(())
    }

    pub fn subtract(_ctx: Context<EmptyCtx>, a: i64, b: i64) -> Result<()> {
        msg!("Subtract: {} - {} = {}", a, b, a - b);
        Ok(())
    }

    pub fn multiply(_ctx: Context<EmptyCtx>, a: i64, b: i64) -> Result<()> {
        msg!("Multiply: {} * {} = {}", a, b, a * b);
        Ok(())
    }

    pub fn divide(_ctx: Context<EmptyCtx>, a: i64, b: i64) -> Result<()> {
        require!(b != 0, CalculatorError::DivideByZero);
        msg!("Divide: {} / {} = {}", a, b, a / b);
        Ok(())
    }
}

#[derive(Accounts)]
pub struct EmptyCtx {}

#[error_code]
pub enum CalculatorError {
    #[msg("Cannot divide by zero.")]
    DivideByZero,
}
