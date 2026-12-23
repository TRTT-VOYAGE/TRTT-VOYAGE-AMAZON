#!/usr/bin/env ruby
# frozen_string_literal: true
require "yaml"

path = ARGV.fetch(0, ".github/TRTT-SPIDER-WEB-NODE.yml")
abort "FAIL: manifest not found: #{path}" unless File.file?(path)
begin
  data = YAML.safe_load(File.read(path, encoding: "UTF-8"), permitted_classes: [], permitted_symbols: [], aliases: false)
rescue Psych::Exception => e
  abort "FAIL: invalid YAML: #{e.message}"
end

def required(hash, key)
  value = hash[key]
  abort "FAIL: missing or invalid #{key}" if value.nil? || value == ""
  value
end

abort "FAIL: root must be a mapping" unless data.is_a?(Hash)
abort "FAIL: schema_version must be 1.0.0" unless required(data, "schema_version") == "1.0.0"
node_id = required(data, "node_id")
abort "FAIL: node_id must be OWNER/REPOSITORY" unless node_id.match?(/\A[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\z/)
required(data, "owner")
required(data, "human_owner")
abort "FAIL: visibility must be public or private" unless %w[public private].include?(required(data, "visibility"))
spider = required(data, "spider_web")
abort "FAIL: spider_web must be a mapping" unless spider.is_a?(Hash)
required(spider, "role")
abort "FAIL: control_plane must use HTTPS" unless required(spider, "control_plane").start_with?("https://")
abort "FAIL: fleet_registry_pr must be a positive integer" unless spider["fleet_registry_pr"].is_a?(Integer) && spider["fleet_registry_pr"].positive?
%w[discovery_status node_manifest_status technical_edge_status].each { |key| required(spider, key) }
contract = required(data, "operating_contract")
abort "FAIL: operating_contract must be a mapping" unless contract.is_a?(Hash)
%w[append_only deletion_zero owner_review_required no_credential_exchange no_runtime_activation preserve_repository_ownership_and_release_process].each do |key|
  abort "FAIL: operating_contract.#{key} must be true" unless contract[key] == true
end
validation = required(data, "validation")
abort "FAIL: validation must be a mapping" unless validation.is_a?(Hash)
%w[metadata_source workflow_status integration_status].each { |key| required(validation, key) }
puts "PASS: valid Spider Web node manifest for #{node_id}; offline validation only."
