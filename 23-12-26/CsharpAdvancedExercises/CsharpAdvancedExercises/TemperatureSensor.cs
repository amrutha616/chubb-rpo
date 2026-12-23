using System;

public class TemperatureSensor
{
    public int Temperature { get; set; }

    // Declare an event
    public event Action<int> TemperatureExceeded;

    // Update temperature
    public void UpdateTemperature(int temperature)
    {
        Temperature = temperature;

        Console.WriteLine($"\nCurrent Temperature: {Temperature}°C");

        // Raise event if temperature exceeds 40°C
        if (Temperature > 40)
        {
            TemperatureExceeded?.Invoke(Temperature);
        }
    }
}