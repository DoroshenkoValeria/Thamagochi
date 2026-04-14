require 'sinatra'
require 'sinatra/json'
require 'json'
require_relative 'tamagotchi'

set :public_folder, File.dirname(__FILE__) + '/public'
set :views, File.dirname(__FILE__) + '/views'

# In-memory storage for the pet
$pet = nil

def get_or_create_pet(name = "Tamagotchi")
  if $pet.nil?
    $pet = Tamagotchi.new(name)
  end
  $pet
end

get '/' do
  erb :index
end

post '/api/pet/create' do
  request.body.rewind
  data = JSON.parse(request.body.read)
  name = data['name'] || "Tamagotchi"
  
  $pet = Tamagotchi.new(name)
  json($pet.status)
end

get '/api/pet/status' do
  pet = get_or_create_pet
  json(pet.status)
end

post '/api/pet/feed' do
  pet = get_or_create_pet
  result = pet.feed
  json(result.merge(status: pet.status))
end

post '/api/pet/play' do
  pet = get_or_create_pet
  result = pet.play
  json(result.merge(status: pet.status))
end

post '/api/pet/sleep' do
  pet = get_or_create_pet
  result = pet.sleep
  json(result.merge(status: pet.status))
end

post '/api/pet/reset' do
  $pet = nil
  json({ success: true, message: "Pet has been reset!" })
end

not_found do
  "404 - Page not found"
end
