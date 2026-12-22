public class LocalFileStorage : IFileStorage
{
    public void Save(string fileName)
    {
        Console.WriteLine($"{fileName} saved to Local Storage");
    }

    public void Delete(string fileName)
    {
        Console.WriteLine($"{fileName} deleted from Local Storage");
    }
}