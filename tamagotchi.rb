require 'json'
require 'time'

class Tamagotchi
  attr_accessor :name, :hunger, :energy, :mood, :last_updated
  
  MAX_HUNGER = 100
  MAX_ENERGY = 100
  MAX_MOOD = 100

  def initialize(name = "Pet")
    @name = name
    @hunger = 50
    @energy = 75
    @mood = 75
    @last_updated = Time.now
    @fed_count = 0
    @played_count = 0
    @slept_count = 0
  end

  def feed
    return { success: false, message: "Pet is not hungry!" } if @hunger < 30

    @hunger = [@hunger - 30, 0].max
    @mood = [@mood + 5, MAX_MOOD].min
    @energy = [@energy - 5, 0].max
    @fed_count += 1
    
    { success: true, message: "#{@name} is happy to eat!", action_count: @fed_count }
  end

  def play
    return { success: false, message: "Pet is too tired to play!" } if @energy < 20

    @mood = [@mood + 20, MAX_MOOD].min
    @hunger = [@hunger + 15, MAX_HUNGER].min
    @energy = [@energy - 25, 0].max
    @played_count += 1

    { success: true, message: "#{@name} had fun playing!", action_count: @played_count }
  end

  def sleep
    return { success: false, message: "Pet is not tired!" } if @energy > 80

    @energy = [@energy + 40, MAX_ENERGY].min
    @hunger = [@hunger + 10, MAX_HUNGER].min
    @mood = [@mood + 5, MAX_MOOD].min
    @slept_count += 1

    { success: true, message: "#{@name} feels refreshed!", action_count: @slept_count }
  end

  def update_state
    time_diff = (Time.now - @last_updated).to_i
    
    # Update every 5 seconds (for faster demo)
    if time_diff >= 5
      @last_updated = Time.now
      
      @hunger = [@hunger + (time_diff / 5), MAX_HUNGER].min
      @energy = [@energy - (time_diff / 10), 0].max
      @mood = [@mood - (time_diff / 8), 0].max
    end
  end

  def status
    update_state
    {
      name: @name,
      hunger: @hunger,
      energy: @energy,
      mood: @mood,
      health_status: get_health_status,
      fed_count: @fed_count,
      played_count: @played_count,
      slept_count: @slept_count
    }
  end

  def get_health_status
    if @hunger > 80
      return "Very Hungry"
    elsif @hunger > 60
      return "Hungry"
    elsif @energy < 20
      return "Exhausted"
    elsif @mood < 30
      return "Sad"
    elsif @mood > 80
      return "Happy"
    else
      return "Normal"
    end
  end

  def is_alive?
    @hunger < 100 && @energy > 0 && @mood > -10
  end

  def to_h
    {
      name: @name,
      hunger: @hunger,
      energy: @energy,
      mood: @mood,
      last_updated: @last_updated,
      fed_count: @fed_count,
      played_count: @played_count,
      slept_count: @slept_count
    }
  end

  def self.from_h(hash)
    pet = new(hash['name'])
    pet.hunger = hash['hunger']
    pet.energy = hash['energy']
    pet.mood = hash['mood']
    pet.last_updated = Time.parse(hash['last_updated'])
    pet.instance_variable_set(:@fed_count, hash['fed_count'])
    pet.instance_variable_set(:@played_count, hash['played_count'])
    pet.instance_variable_set(:@slept_count, hash['slept_count'])
    pet
  end
end
