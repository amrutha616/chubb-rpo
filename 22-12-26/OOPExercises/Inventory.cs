public class Inventory
{
    public int ItemId { get; set; }
    public string ItemName { get; set; }

    private int availableQuantity;

    public int AvailableQuantity
    {
        get { return availableQuantity; }
    }

    public Inventory(int itemId, string itemName)
    {
        ItemId = itemId;
        ItemName = itemName;
        availableQuantity = 0;
    }

    public void AddStock(int quantity)
    {
        if (quantity <= 0)
        {
            Console.WriteLine("Invalid quantity");
            return;
        }

        availableQuantity += quantity;
        Console.WriteLine("Stock added successfully");
    }

    public void RemoveStock(int quantity)
    {
        if (quantity <= 0)
        {
            Console.WriteLine("Invalid quantity");
            return;
        }

        if (quantity > availableQuantity)
        {
            Console.WriteLine("Insufficient stock");
            return;
        }

        availableQuantity -= quantity;
        Console.WriteLine("Stock removed successfully");
    }

    public void DisplayStock()
    {
        Console.WriteLine($"Item ID: {ItemId}");
        Console.WriteLine($"Item Name: {ItemName}");
        Console.WriteLine($"Available Quantity: {AvailableQuantity}");
    }
}