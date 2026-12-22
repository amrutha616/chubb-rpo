public class Patient
{
    public int PatientId { get; set; }
    public string Name { get; set; }
    public int NumberOfDays { get; set; }
    public decimal ChargePerDay { get; set; }

    private int age;

    public int Age
    {
        get { return age; }
        set
        {
            if (value >= 0 && value <= 120)
                age = value;
            else
                Console.WriteLine("Invalid Age");
        }
    }

    // Parameterless Constructor
    public Patient()
    {
        PatientId = 0;
        Name = "Unknown";
        Age = 0;
        NumberOfDays = 0;
        ChargePerDay = 0;
    }

    // Parameterized Constructor
    public Patient(int patientId, string name,
        int age, int numberOfDays, decimal chargePerDay)
    {
        PatientId = patientId;
        Name = name;
        Age = age;
        NumberOfDays = numberOfDays;
        ChargePerDay = chargePerDay;
    }

    public decimal CalculateBill()
    {
        return NumberOfDays * ChargePerDay;
    }

    public void DisplayDetails()
    {
        Console.WriteLine($"Patient ID: {PatientId}");
        Console.WriteLine($"Name: {Name}");
        Console.WriteLine($"Age: {Age}");
        Console.WriteLine($"Number of Days: {NumberOfDays}");
        Console.WriteLine($"Charge Per Day: {ChargePerDay}");
        Console.WriteLine($"Total Bill: {CalculateBill()}");
        Console.WriteLine();
    }
}