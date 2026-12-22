public class FileManager
{
    // Upload a single file
    public void Upload(IFileStorage storage, string fileName)
    {
        storage.Save(fileName);
    }

    // Upload multiple files
    public void Upload(IFileStorage storage, string[] fileNames)
    {
        foreach (string fileName in fileNames)
        {
            storage.Save(fileName);
        }
    }
}