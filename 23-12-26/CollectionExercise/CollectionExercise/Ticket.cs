public class Ticket
{
    public int TicketId { get; set; }
    public string Description { get; set; }
    public string Status { get; set; }

    public Ticket(int ticketId, string description, string status)
    {
        TicketId = ticketId;
        Description = description;
        Status = status;
    }
}