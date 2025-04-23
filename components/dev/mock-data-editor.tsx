"use client"

import { DialogFooter } from "@/components/ui/dialog"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import {
  getAllMockDataKeys,
  retrieveMockData,
  storeMockData,
  exportAllMockData,
  exportMockDataEntity,
  importMockData,
  parseJsonFile,
} from "@/lib/mock-config"
import { initializeMockData } from "@/lib/mock-data"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/components/ui/use-toast"
import { Download, Upload, Save, RefreshCw, Plus, Trash2 } from "lucide-react"

interface MockDataEditorProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function MockDataEditor({ open, onOpenChange }: MockDataEditorProps) {
  const [mockDataKeys, setMockDataKeys] = useState<string[]>([])
  const [selectedKey, setSelectedKey] = useState<string>("")
  const [mockData, setMockData] = useState<string>("")
  const [isValid, setIsValid] = useState<boolean>(true)
  const [validationError, setValidationError] = useState<string>("")
  const [isImportDialogOpen, setIsImportDialogOpen] = useState<boolean>(false)
  const [importOptions, setImportOptions] = useState({
    replaceAll: false,
    selectedEntities: [] as string[],
  })
  const [importedData, setImportedData] = useState<any>(null)
  const [importedEntities, setImportedEntities] = useState<string[]>([])
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState<boolean>(false)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState<boolean>(false)
  const [newEntityName, setNewEntityName] = useState<string>("")
  const fileInputRef = useRef<HTMLInputElement>(null)
  const toast = useToast()

  // Load mock data keys when the dialog opens
  useEffect(() => {
    if (open) {
      loadMockDataKeys()
    }
  }, [open])

  // Load mock data when selected key changes
  useEffect(() => {
    if (selectedKey) {
      loadMockData(selectedKey)
    }
  }, [selectedKey])

  // Load all mock data keys
  const loadMockDataKeys = () => {
    const keys = getAllMockDataKeys()
    setMockDataKeys(keys)

    // Select the first key if available
    if (keys.length > 0 && !selectedKey) {
      setSelectedKey(keys[0])
    }
  }

  // Load mock data for a specific key
  const loadMockData = (key: string) => {
    const data = retrieveMockData(key, null)
    setMockData(JSON.stringify(data, null, 2))
    setIsValid(true)
    setValidationError("")
  }

  // Handle mock data change
  const handleMockDataChange = (value: string) => {
    setMockData(value)

    // Validate JSON
    try {
      JSON.parse(value)
      setIsValid(true)
      setValidationError("")
    } catch (error: any) {
      setIsValid(false)
      setValidationError(error.message)
    }
  }

  // Save mock data
  const handleSave = () => {
    if (!isValid) {
      toast.toast({
        title: "Invalid JSON",
        description: "Please fix the JSON errors before saving.",
        variant: "destructive",
      })
      return
    }

    try {
      const parsedData = JSON.parse(mockData)
      storeMockData(selectedKey, parsedData)

      toast.toast({
        title: "Saved",
        description: `Mock data for ${selectedKey} has been saved.`,
      })
    } catch (error: any) {
      toast.toast({
        title: "Error",
        description: `Failed to save mock data: ${error.message}`,
        variant: "destructive",
      })
    }
  }

  // Reset mock data
  const handleReset = async () => {
    try {
      await initializeMockData()
      loadMockDataKeys()

      toast.toast({
        title: "Reset Complete",
        description: "Mock data has been reset to default values.",
      })
    } catch (error: any) {
      toast.toast({
        title: "Error",
        description: `Failed to reset mock data: ${error.message}`,
        variant: "destructive",
      })
    }
  }

  // Export all mock data
  const handleExportAll = () => {
    try {
      exportAllMockData()

      toast.toast({
        title: "Export Complete",
        description: "All mock data has been exported to a JSON file.",
      })
    } catch (error: any) {
      toast.toast({
        title: "Export Error",
        description: `Failed to export mock data: ${error.message}`,
        variant: "destructive",
      })
    }
  }

  // Export selected mock data
  const handleExportSelected = () => {
    if (!selectedKey) {
      toast.toast({
        title: "No Selection",
        description: "Please select a mock data entity to export.",
        variant: "destructive",
      })
      return
    }

    try {
      exportMockDataEntity(selectedKey)

      toast.toast({
        title: "Export Complete",
        description: `Mock data for ${selectedKey} has been exported to a JSON file.`,
      })
    } catch (error: any) {
      toast.toast({
        title: "Export Error",
        description: `Failed to export mock data: ${error.message}`,
        variant: "destructive",
      })
    }
  }

  // Handle file selection for import
  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    try {
      const jsonData = await parseJsonFile(file)
      setImportedData(jsonData)

      // Extract available entities from the imported data
      const entities = Object.keys(jsonData).filter((key) => key !== "_config")
      setImportedEntities(entities)

      // Default to importing all entities
      setImportOptions({
        replaceAll: false,
        selectedEntities: entities,
      })

      setIsImportDialogOpen(true)
    } catch (error: any) {
      toast.toast({
        title: "Import Error",
        description: `Failed to parse JSON file: ${error.message}`,
        variant: "destructive",
      })
    }

    // Reset the file input
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  // Handle import confirmation
  const handleImportConfirm = () => {
    if (!importedData) return

    const result = importMockData(importedData, {
      replaceAll: importOptions.replaceAll,
      entities: importOptions.selectedEntities,
    })

    if (result.success) {
      toast.toast({
        title: "Import Complete",
        description: result.message,
      })

      // Reload mock data keys
      loadMockDataKeys()
    } else {
      toast.toast({
        title: "Import Error",
        description: result.message,
        variant: "destructive",
      })
    }

    setIsImportDialogOpen(false)
    setImportedData(null)
  }

  // Handle entity deletion
  const handleDeleteEntity = () => {
    if (!selectedKey) return

    try {
      // Remove from local storage
      localStorage.removeItem(`startup-tracker:mock-data:${selectedKey}`)

      // Update state
      setMockDataKeys(mockDataKeys.filter((key) => key !== selectedKey))
      setSelectedKey(mockDataKeys.filter((key) => key !== selectedKey)[0] || "")

      toast.toast({
        title: "Entity Deleted",
        description: `Mock data entity "${selectedKey}" has been deleted.`,
      })
    } catch (error: any) {
      toast.toast({
        title: "Delete Error",
        description: `Failed to delete mock data entity: ${error.message}`,
        variant: "destructive",
      })
    }

    setIsDeleteDialogOpen(false)
  }

  // Handle adding a new entity
  const handleAddEntity = () => {
    if (!newEntityName.trim()) {
      toast.toast({
        title: "Invalid Name",
        description: "Please enter a valid entity name.",
        variant: "destructive",
      })
      return
    }

    // Check if entity already exists
    if (mockDataKeys.includes(newEntityName)) {
      toast.toast({
        title: "Entity Exists",
        description: `An entity with the name "${newEntityName}" already exists.`,
        variant: "destructive",
      })
      return
    }

    try {
      // Store empty object as initial data
      storeMockData(newEntityName, {})

      // Update state
      setMockDataKeys([...mockDataKeys, newEntityName])
      setSelectedKey(newEntityName)

      toast.toast({
        title: "Entity Created",
        description: `New mock data entity "${newEntityName}" has been created.`,
      })

      setNewEntityName("")
      setIsAddDialogOpen(false)
    } catch (error: any) {
      toast.toast({
        title: "Create Error",
        description: `Failed to create mock data entity: ${error.message}`,
        variant: "destructive",
      })
    }
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle>Mock Data Editor</DialogTitle>
            <DialogDescription>View and edit mock data used in the application.</DialogDescription>
          </DialogHeader>

          <div className="flex-1 overflow-hidden flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Select value={selectedKey} onValueChange={setSelectedKey}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Select entity" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockDataKeys.map((key) => (
                      <SelectItem key={key} value={key}>
                        {key}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button variant="outline" size="icon" onClick={() => setIsAddDialogOpen(true)}>
                  <Plus className="h-4 w-4" />
                </Button>
                {selectedKey && (
                  <Button variant="outline" size="icon" onClick={() => setIsDeleteDialogOpen(true)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>

              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" onClick={handleExportSelected}>
                  <Download className="mr-2 h-4 w-4" />
                  Export Selected
                </Button>
                <Button variant="outline" size="sm" onClick={handleExportAll}>
                  <Download className="mr-2 h-4 w-4" />
                  Export All
                </Button>
                <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                  <Upload className="mr-2 h-4 w-4" />
                  Import
                </Button>
                <input ref={fileInputRef} type="file" accept=".json" onChange={handleFileSelect} className="hidden" />
              </div>
            </div>

            <div className="flex-1 overflow-hidden">
              <Textarea
                value={mockData}
                onChange={(e) => handleMockDataChange(e.target.value)}
                className="font-mono h-full min-h-[400px] resize-none"
                placeholder="Select an entity to view and edit its mock data."
                disabled={!selectedKey}
              />
            </div>

            {!isValid && <div className="mt-2 text-sm text-red-500">{validationError}</div>}
          </div>

          <DialogFooter className="flex justify-between">
            <Button variant="outline" onClick={handleReset}>
              <RefreshCw className="mr-2 h-4 w-4" />
              Reset to Defaults
            </Button>
            <Button onClick={handleSave} disabled={!selectedKey || !isValid}>
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Import Options Dialog */}
      <Dialog open={isImportDialogOpen} onOpenChange={setIsImportDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Import Mock Data</DialogTitle>
            <DialogDescription>Configure how to import the selected mock data file.</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="replaceAll"
                checked={importOptions.replaceAll}
                onChange={(e) =>
                  setImportOptions({
                    ...importOptions,
                    replaceAll: e.target.checked,
                  })
                }
              />
              <Label htmlFor="replaceAll">Replace all existing mock data</Label>
            </div>

            <div className="space-y-2">
              <Label>Select entities to import:</Label>
              <div className="max-h-[200px] overflow-y-auto border rounded-md p-2">
                {importedEntities.map((entity) => (
                  <div key={entity} className="flex items-center space-x-2 py-1">
                    <input
                      type="checkbox"
                      id={`entity-${entity}`}
                      checked={importOptions.selectedEntities.includes(entity)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setImportOptions({
                            ...importOptions,
                            selectedEntities: [...importOptions.selectedEntities, entity],
                          })
                        } else {
                          setImportOptions({
                            ...importOptions,
                            selectedEntities: importOptions.selectedEntities.filter((e) => e !== entity),
                          })
                        }
                      }}
                    />
                    <Label htmlFor={`entity-${entity}`}>{entity}</Label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsImportDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleImportConfirm}>Import</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Mock Data Entity</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete the mock data entity "{selectedKey}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteEntity} className="bg-red-600 hover:bg-red-700">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Add Entity Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Mock Data Entity</DialogTitle>
            <DialogDescription>Create a new mock data entity with an empty object as initial data.</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="entityName">Entity Name</Label>
              <Input
                id="entityName"
                value={newEntityName}
                onChange={(e) => setNewEntityName(e.target.value)}
                placeholder="e.g., custom-programs"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddEntity} disabled={!newEntityName.trim()}>
              Create
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
