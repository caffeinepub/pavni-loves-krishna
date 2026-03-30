import List "mo:core/List";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Iter "mo:core/Iter";

actor {
  type Message = {
    author : Text;
    message : Text;
    timestamp : Int;
  };

  let messages = List.empty<Message>();
  var nextId = 0;

  /// Add a new love message.
  public func addMessage(author : Text, message : Text) : async Nat {
    if (author.size() > 50) {
      Runtime.trap("Author name too long. Max 50 characters.");
    };
    if (message.size() > 1000) {
      Runtime.trap("Message too long. Max 1000 characters.");
    };

    let newMessage : Message = {
      author;
      message;
      timestamp = Time.now();
    };
    messages.add(newMessage);
    let id = nextId;
    nextId += 1;
    id;
  };

  /// Retrieve all love messages.
  public query func getAllMessages() : async [Message] {
    messages.reverse().values().toArray();
  };

  /// Get a specific message by id.
  public query func getMessage(id : Nat) : async Message {
    if (id >= nextId) {
      Runtime.trap("Message does not exist.");
    };
    messages.at(id);
  };

  /// Get total number of messages.
  public query func getMessageCount() : async Nat {
    nextId;
  };
};
