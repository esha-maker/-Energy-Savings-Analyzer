import pandas as pd

# bill.csv me hona chahiye: date, kwh, cost
df = pd.read_csv("bill.csv")

total_kwh = df["kwh"].sum()
total_cost = df["cost"].sum()
avg_per_day = df["kwh"].mean()

# Waste dhoondhna - jab usage average se 30% zyada ho
waste_days = df[df["kwh"] > avg_per_day * 1.3]

print(f"Total Usage: {total_kwh} kWh")
print(f"Total Cost: ${total_cost}")
print(f"Waste Days: {len(waste_days)} days")

# Tariff suggestion
if avg_per_day > 500:
    print("Suggestion: Switch to Time-of-Use tariff, save ~15%")
else:
    print("Suggestion: Keep current tariff, focus on HVAC")
