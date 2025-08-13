import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Plus, 
  Trash2, 
  GripVertical, 
  FileText, 
  Mail, 
  Phone, 
  Calendar, 
  CheckSquare,
  Circle,
  List,
  Upload,
  Star,
  Hash,
  Globe,
  Copy,
  Eye,
  Settings
} from "lucide-react";

const fieldTypes = [
  { type: "text", label: "Text Input", icon: FileText },
  { type: "email", label: "Email", icon: Mail },
  { type: "phone", label: "Phone", icon: Phone },
  { type: "textarea", label: "Text Area", icon: FileText },
  { type: "select", label: "Dropdown", icon: List },
  { type: "checkbox", label: "Checkbox", icon: CheckSquare },
  { type: "radio", label: "Radio Button", icon: Circle },
  { type: "date", label: "Date", icon: Calendar },
  { type: "number", label: "Number", icon: Hash },
  { type: "file", label: "File Upload", icon: Upload },
  { type: "rating", label: "Rating", icon: Star },
  { type: "url", label: "URL", icon: Globe }
];

const formTemplates = [
  {
    id: 1,
    name: "Contact Form",
    description: "Simple contact form with name, email, and message",
    fields: ["text", "email", "textarea"],
    category: "General"
  },
  {
    id: 2,
    name: "Newsletter Signup",
    description: "Email subscription form with optional name field",
    fields: ["text", "email", "checkbox"],
    category: "Marketing"
  },
  {
    id: 3,
    name: "Job Application",
    description: "Comprehensive job application form",
    fields: ["text", "email", "phone", "file", "textarea"],
    category: "HR"
  },
  {
    id: 4,
    name: "Event Registration",
    description: "Registration form for events and webinars",
    fields: ["text", "email", "phone", "select", "checkbox"],
    category: "Events"
  },
  {
    id: 5,
    name: "Feedback Survey",
    description: "Customer feedback and rating form",
    fields: ["text", "email", "rating", "radio", "textarea"],
    category: "Feedback"
  }
];

interface FormField {
  id: string;
  type: string;
  label: string;
  placeholder: string;
  required: boolean;
  options?: string[];
  validation?: string;
}

interface FormBuilderProps {
  onFormSave: (form: any) => void;
}

export default function FormBuilder({ onFormSave }: FormBuilderProps) {
  const [formFields, setFormFields] = useState<FormField[]>([]);
  const [selectedField, setSelectedField] = useState<FormField | null>(null);
  const [formSettings, setFormSettings] = useState({
    title: "Contact Form",
    description: "Get in touch with us",
    submitText: "Submit",
    successMessage: "Thank you for your submission!",
    redirectUrl: "",
    enableSpamProtection: true,
    requireAllFields: false,
    allowMultipleSubmissions: true
  });
  const [previewMode, setPreviewMode] = useState(false);

  const addField = (type: string) => {
    const newField: FormField = {
      id: `field_${Date.now()}`,
      type,
      label: `${fieldTypes.find(ft => ft.type === type)?.label || 'Field'}`,
      placeholder: `Enter your ${type}`,
      required: false,
      options: type === 'select' || type === 'radio' ? ['Option 1', 'Option 2'] : undefined
    };
    setFormFields([...formFields, newField]);
    setSelectedField(newField);
  };

  const updateField = (fieldId: string, updates: Partial<FormField>) => {
    const updatedFields = formFields.map(field =>
      field.id === fieldId ? { ...field, ...updates } : field
    );
    setFormFields(updatedFields);
    if (selectedField?.id === fieldId) {
      setSelectedField({ ...selectedField, ...updates });
    }
  };

  const removeField = (fieldId: string) => {
    setFormFields(formFields.filter(field => field.id !== fieldId));
    if (selectedField?.id === fieldId) {
      setSelectedField(null);
    }
  };

  const loadTemplate = (template: any) => {
    const templateFields = template.fields.map((type: string, index: number) => ({
      id: `field_${Date.now()}_${index}`,
      type,
      label: `${fieldTypes.find(ft => ft.type === type)?.label || 'Field'} ${index + 1}`,
      placeholder: `Enter your ${type}`,
      required: index < 2, // First two fields required
      options: type === 'select' || type === 'radio' ? ['Option 1', 'Option 2'] : undefined
    }));
    setFormFields(templateFields);
    setFormSettings({ ...formSettings, title: template.name });
  };

  const renderFieldPreview = (field: FormField) => {
    const FieldIcon = fieldTypes.find(ft => ft.type === field.type)?.icon || FileText;
    
    switch (field.type) {
      case 'text':
      case 'email':
      case 'phone':
      case 'url':
      case 'number':
        return (
          <Input
            placeholder={field.placeholder}
            type={field.type}
            disabled
          />
        );
      case 'textarea':
        return (
          <Textarea
            placeholder={field.placeholder}
            disabled
            className="h-20"
          />
        );
      case 'select':
        return (
          <Select disabled>
            <SelectTrigger>
              <SelectValue placeholder="Select an option" />
            </SelectTrigger>
          </Select>
        );
      case 'checkbox':
        return (
          <div className="flex items-center space-x-2">
            <input type="checkbox" disabled />
            <label className="text-sm">{field.label}</label>
          </div>
        );
      case 'radio':
        return (
          <div className="space-y-2">
            {field.options?.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <input type="radio" name={field.id} disabled />
                <label className="text-sm">{option}</label>
              </div>
            ))}
          </div>
        );
      case 'file':
        return (
          <div className="border-2 border-dashed border-slate-300 rounded-lg p-4 text-center">
            <Upload className="w-6 h-6 mx-auto text-slate-400 mb-2" />
            <span className="text-sm text-slate-500">Upload file</span>
          </div>
        );
      case 'rating':
        return (
          <div className="flex space-x-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="w-5 h-5 text-slate-300" />
            ))}
          </div>
        );
      default:
        return (
          <Input
            placeholder={field.placeholder}
            disabled
          />
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <FileText className="w-5 h-5" />
          <h2 className="text-xl font-semibold">Form Builder</h2>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant={previewMode ? "default" : "outline"}
            size="sm"
            onClick={() => setPreviewMode(!previewMode)}
            data-testid="button-toggle-preview"
          >
            <Eye className="w-4 h-4 mr-2" />
            {previewMode ? "Edit" : "Preview"}
          </Button>
          <Button size="sm" data-testid="button-save-form">
            Save Form
          </Button>
        </div>
      </div>

      {!previewMode ? (
        <div className="grid grid-cols-4 gap-6">
          {/* Field Types Sidebar */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Field Types</CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <ScrollArea className="h-64">
                  <div className="space-y-2">
                    {fieldTypes.map((fieldType) => {
                      const Icon = fieldType.icon;
                      return (
                        <Button
                          key={fieldType.type}
                          variant="ghost"
                          size="sm"
                          className="w-full justify-start"
                          onClick={() => addField(fieldType.type)}
                          data-testid={`add-field-${fieldType.type}`}
                        >
                          <Icon className="w-4 h-4 mr-2" />
                          {fieldType.label}
                        </Button>
                      );
                    })}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Templates</CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <ScrollArea className="h-48">
                  <div className="space-y-2">
                    {formTemplates.map((template) => (
                      <div key={template.id} className="p-2 border rounded cursor-pointer hover:bg-slate-50" onClick={() => loadTemplate(template)} data-testid={`template-${template.id}`}>
                        <h4 className="text-xs font-medium">{template.name}</h4>
                        <p className="text-xs text-slate-500 mt-1">{template.description}</p>
                        <Badge variant="outline" className="text-xs mt-1">{template.category}</Badge>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Form Builder Area */}
          <div className="col-span-2 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Form Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold">{formSettings.title}</h3>
                    {formSettings.description && (
                      <p className="text-sm text-slate-600">{formSettings.description}</p>
                    )}
                  </div>
                  
                  <ScrollArea className="h-96">
                    <div className="space-y-4">
                      {formFields.map((field, index) => (
                        <div
                          key={field.id}
                          className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                            selectedField?.id === field.id ? 'border-primary bg-primary/5' : 'hover:bg-slate-50'
                          }`}
                          onClick={() => setSelectedField(field)}
                          data-testid={`field-${field.id}`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <GripVertical className="w-4 h-4 text-slate-400" />
                              <Label className="text-sm">
                                {field.label}
                                {field.required && <span className="text-red-500 ml-1">*</span>}
                              </Label>
                            </div>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeField(field.id);
                              }}
                              data-testid={`remove-field-${field.id}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                          {renderFieldPreview(field)}
                        </div>
                      ))}
                      
                      {formFields.length === 0 && (
                        <div className="text-center py-8 text-slate-500">
                          <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                          <p>No fields added yet</p>
                          <p className="text-sm">Add fields from the sidebar to get started</p>
                        </div>
                      )}
                    </div>
                  </ScrollArea>
                  
                  {formFields.length > 0 && (
                    <Button className="w-full" disabled>
                      {formSettings.submitText}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Properties Panel */}
          <div className="space-y-4">
            <Tabs defaultValue="field">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="field">Field</TabsTrigger>
                <TabsTrigger value="form">Form</TabsTrigger>
              </TabsList>
              
              <TabsContent value="field">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Field Properties</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {selectedField ? (
                      <>
                        <div>
                          <Label className="text-xs">Label</Label>
                          <Input
                            value={selectedField.label}
                            onChange={(e) => updateField(selectedField.id, { label: e.target.value })}
                            data-testid="input-field-label"
                          />
                        </div>
                        
                        <div>
                          <Label className="text-xs">Placeholder</Label>
                          <Input
                            value={selectedField.placeholder}
                            onChange={(e) => updateField(selectedField.id, { placeholder: e.target.value })}
                            data-testid="input-field-placeholder"
                          />
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <Label className="text-xs">Required</Label>
                          <Switch
                            checked={selectedField.required}
                            onCheckedChange={(checked) => updateField(selectedField.id, { required: checked })}
                            data-testid="switch-field-required"
                          />
                        </div>
                        
                        {(selectedField.type === 'select' || selectedField.type === 'radio') && (
                          <div>
                            <Label className="text-xs">Options</Label>
                            <div className="space-y-2">
                              {selectedField.options?.map((option, index) => (
                                <div key={index} className="flex items-center space-x-2">
                                  <Input
                                    value={option}
                                    onChange={(e) => {
                                      const newOptions = [...(selectedField.options || [])];
                                      newOptions[index] = e.target.value;
                                      updateField(selectedField.id, { options: newOptions });
                                    }}
                                    data-testid={`input-option-${index}`}
                                  />
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => {
                                      const newOptions = selectedField.options?.filter((_, i) => i !== index);
                                      updateField(selectedField.id, { options: newOptions });
                                    }}
                                    data-testid={`remove-option-${index}`}
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              ))}
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  const newOptions = [...(selectedField.options || []), `Option ${(selectedField.options?.length || 0) + 1}`];
                                  updateField(selectedField.id, { options: newOptions });
                                }}
                                data-testid="button-add-option"
                              >
                                <Plus className="w-4 h-4 mr-1" />
                                Add Option
                              </Button>
                            </div>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="text-center py-8 text-slate-500">
                        <Settings className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">Select a field to edit properties</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="form">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Form Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-xs">Form Title</Label>
                      <Input
                        value={formSettings.title}
                        onChange={(e) => setFormSettings({ ...formSettings, title: e.target.value })}
                        data-testid="input-form-title"
                      />
                    </div>
                    
                    <div>
                      <Label className="text-xs">Description</Label>
                      <Textarea
                        value={formSettings.description}
                        onChange={(e) => setFormSettings({ ...formSettings, description: e.target.value })}
                        className="h-16"
                        data-testid="textarea-form-description"
                      />
                    </div>
                    
                    <div>
                      <Label className="text-xs">Submit Button Text</Label>
                      <Input
                        value={formSettings.submitText}
                        onChange={(e) => setFormSettings({ ...formSettings, submitText: e.target.value })}
                        data-testid="input-submit-text"
                      />
                    </div>
                    
                    <div>
                      <Label className="text-xs">Success Message</Label>
                      <Textarea
                        value={formSettings.successMessage}
                        onChange={(e) => setFormSettings({ ...formSettings, successMessage: e.target.value })}
                        className="h-16"
                        data-testid="textarea-success-message"
                      />
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label className="text-xs">Spam Protection</Label>
                        <Switch
                          checked={formSettings.enableSpamProtection}
                          onCheckedChange={(checked) => setFormSettings({ ...formSettings, enableSpamProtection: checked })}
                          data-testid="switch-spam-protection"
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <Label className="text-xs">Multiple Submissions</Label>
                        <Switch
                          checked={formSettings.allowMultipleSubmissions}
                          onCheckedChange={(checked) => setFormSettings({ ...formSettings, allowMultipleSubmissions: checked })}
                          data-testid="switch-multiple-submissions"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      ) : (
        /* Preview Mode */
        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-8">
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold">{formSettings.title}</h2>
                {formSettings.description && (
                  <p className="text-slate-600 mt-2">{formSettings.description}</p>
                )}
              </div>
              
              <div className="space-y-4">
                {formFields.map((field) => (
                  <div key={field.id} className="space-y-2">
                    <Label>
                      {field.label}
                      {field.required && <span className="text-red-500 ml-1">*</span>}
                    </Label>
                    {renderFieldPreview(field)}
                  </div>
                ))}
              </div>
              
              {formFields.length > 0 && (
                <Button className="w-full">
                  {formSettings.submitText}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}