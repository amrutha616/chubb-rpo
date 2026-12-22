public class AzureFileStorage : IFileStorage
{
    public void Save(string fileName)
    {
        Console.WriteLine($"{fileName} saved to Azure Storage");
    }

    public void Delete(string fileName)
    {
        Console.WriteLine($"{fileName} deleted from Azure Storage");
    }
}