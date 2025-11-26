import { Button } from "@/components/ui/button";
import { ArrowLeft, Phone, Plus, UserCircle, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const Contacts = () => {
  const [contacts, setContacts] = useState<Array<{ name: string; phone: string; relation?: string }>>([]);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [relation, setRelation] = useState("");

  const addContact = () => {
    if (!name.trim() || !phone.trim()) return;
    setContacts((c) => [...c, { name: name.trim(), phone: phone.trim(), relation: relation.trim() || "" }]);
    setName("");
    setPhone("");
    setRelation("");
    setShowForm(false);
  };

  const removeContact = (index: number) => {
    setContacts((c) => c.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link to="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-semibold">Emergency Contacts</h1>
            <p className="text-sm text-muted-foreground">Manage your trusted contacts</p>
          </div>
        </div>

        {/* Add Contact Button */}
        <div className="mb-6">
          <Button
            onClick={() => setShowForm((s) => !s)}
            className="w-full bg-gradient-to-r from-primary to-primary-purple glow-primary rounded-full py-4"
          >
            <Plus className="w-5 h-5 mr-2" />
            {contacts.length ? "Add Emergency Contact" : "Add your first Emergency Contact"}
          </Button>
        </div>

        {/* Add Form */}
        {showForm && (
          <div className="glass rounded-2xl p-4 mb-4">
            <label className="text-xs">Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full mb-2 p-2 rounded-md bg-transparent border border-white/10" placeholder="Contact name" />
            <label className="text-xs">Phone</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full mb-2 p-2 rounded-md bg-transparent border border-white/10" placeholder="Phone number" />
            <label className="text-xs">Relation (optional)</label>
            <input value={relation} onChange={(e) => setRelation(e.target.value)} className="w-full mb-4 p-2 rounded-md bg-transparent border border-white/10" placeholder="e.g. Mom, Friend" />
            <div className="flex gap-2">
              <Button onClick={addContact} className="flex-1">Save</Button>
              <Button variant="outline" onClick={() => setShowForm(false)} className="flex-1">Cancel</Button>
            </div>
          </div>
        )}

        {/* Contacts List or Empty State */}
        <div className="space-y-3">
          {contacts.length === 0 ? (
            <div className="glass rounded-2xl p-6 text-center">
              <UserCircle className="w-12 h-12 mx-auto mb-3 opacity-80" />
              <p className="font-semibold mb-2">No emergency contacts yet</p>
              <p className="text-sm text-muted-foreground mb-4">Add trusted contacts who will be notified during an SOS.</p>
              <Button onClick={() => setShowForm(true)} className="mx-auto">Add Contact</Button>
            </div>
          ) : (
            contacts.map((contact, index) => (
              <div key={index} className="glass rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-purple rounded-full flex items-center justify-center">
                    <UserCircle className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold">{contact.name}</h3>
                      {contact.relation && (
                        <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">
                          {contact.relation}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{contact.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="icon" variant="ghost" className="rounded-full hover:bg-primary/10">
                    <Phone className="w-5 h-5" />
                  </Button>
                  <Button size="icon" variant="ghost" className="rounded-full" onClick={() => removeContact(index)}>
                    <Trash2 className="w-5 h-5 text-destructive" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Info Card */}
        <div className="glass rounded-2xl p-6 mt-6">
          <h3 className="font-semibold mb-2">How it works</h3>
          <p className="text-sm text-muted-foreground">
            When you activate SOS, these contacts will receive your live location, 
            audio recording, and emergency details instantly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contacts;
