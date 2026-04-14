task :default => :server

desc "Install dependencies"
task :install do
  sh "bundle install"
end

desc "Start the Tamagotchi game server"
task :server do
  exec "ruby app.rb"
end

desc "Start with custom port (usage: rake server PORT=3000)"
task :server_custom do
  port = ENV['PORT'] || 4567
  exec "ruby app.rb -p #{port}"
end

desc "Run tests (if added)"
task :test do
  puts "Testing Tamagotchi..."
  sh "ruby -I lib test/*.rb" if File.exist?("test")
end

desc "Clean up (if needed)"
task :clean do
  puts "Cleaning up..."
end
