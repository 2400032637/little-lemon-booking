import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "./BookingForm";

test("renders booking form heading", () => {
  render(<BookingForm onSubmit={() => {}} />);
  const nameInput = screen.getByLabelText(/name/i);
  expect(nameInput).toBeInTheDocument();
});

test("shows error when submitting empty form", () => {
  const handleSubmit = jest.fn();
  render(<BookingForm onSubmit={handleSubmit} />);
  const button = screen.getByText(/book now/i);
  fireEvent.click(button);
  expect(screen.getByText(/Name is required/i)).toBeInTheDocument();
});
