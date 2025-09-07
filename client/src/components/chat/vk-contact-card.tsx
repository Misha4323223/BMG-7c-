import React from "react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  MapPin, 
  MessageCircle, 
  Calendar, 
  TrendingUp,
  DollarSign,
  Clock
} from "lucide-react";
import { formatTimeAgo } from "@/lib/utils";

interface VkContact {
  id: string;
  vkUserId: number;
  firstName?: string;
  lastName?: string;
  screenName?: string;
  photo?: string;
  city?: string;
  country?: string;
  lastMessageDate?: string;
  messageCount: number;
  leadStatus: string;
  businessPotential?: string;
  estimatedOrderValue?: number;
  lastSyncAt?: string;
  createdAt: string;
}

interface VkMessage {
  id: string;
  vkMessageId: number;
  vkUserId: number;
  text: string;
  isRead: boolean;
  isOutgoing: boolean;
  leadScore: number;
  createdAt: string;
  contact?: {
    firstName: string;
    lastName: string;
    leadStatus: string;
  };
}

interface VkContactCardProps {
  contact?: VkContact;
  message?: VkMessage;
  onClick: () => void;
  className?: string;
}

const getLeadBadgeColor = (leadStatus: string) => {
  switch (leadStatus) {
    case 'hot':
      return 'bg-red-500/20 text-red-400 border-red-500/30';
    case 'warm':
      return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
    case 'cold':
      return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    case 'converted':
      return 'bg-green-500/20 text-green-400 border-green-500/30';
    default:
      return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  }
};

const getPotentialBadgeColor = (potential: string) => {
  switch (potential) {
    case 'high':
      return 'bg-red-500/20 text-red-400 border-red-500/30';
    case 'medium':
      return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
    case 'low':
      return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    default:
      return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  }
};

const getLeadStatusDisplay = (status: string) => {
  switch (status) {
    case 'hot': return 'Горячий';
    case 'warm': return 'Тёплый';
    case 'cold': return 'Холодный';
    case 'converted': return 'Клиент';
    default: return status;
  }
};

const getPotentialDisplay = (potential: string) => {
  switch (potential) {
    case 'high': return 'Высокий';
    case 'medium': return 'Средний';
    case 'low': return 'Низкий';
    default: return potential;
  }
};

export default function VkContactCard({ contact, message, onClick, className = "" }: VkContactCardProps) {
  // Determine data source - either from contact or message with full contact data
  const displayData = contact || message?.contact || {
    firstName: message?.contact?.firstName || '',
    lastName: message?.contact?.lastName || '',
    leadStatus: message?.contact?.leadStatus || '',
    vkUserId: message?.vkUserId || 0,
    messageCount: 1, // For messages view, count as 1
    photo: undefined,
    city: undefined,
    country: undefined,
    lastMessageDate: message?.createdAt,
    businessPotential: undefined,
    estimatedOrderValue: undefined
  };

  const fullName = `${displayData.firstName || ''} ${displayData.lastName || ''}`.trim() || 'Неизвестный пользователь';
  const initials = `${displayData.firstName?.[0] || '?'}${displayData.lastName?.[0] || ''}`;

  return (
    <div 
      className={`relative p-4 pb-12 rounded-lg bg-black/20 border border-blue-500/30 hover:bg-blue-500/5 transition-all duration-200 cursor-pointer group ${className}`}
      onClick={onClick}
      data-testid={`vk-contact-card-${displayData.vkUserId}`}
    >
      {/* Header with Avatar and Basic Info */}
      <div className="flex items-start space-x-3 mb-3">
        <Avatar className="h-12 w-12 ring-2 ring-blue-500/30">
          <AvatarImage src={displayData.photo} />
          <AvatarFallback className="bg-blue-500/20 text-blue-300 font-medium">
            {initials}
          </AvatarFallback>
        </Avatar>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-sm font-medium text-blue-300 truncate" data-testid="text-contact-name">
                {fullName}
              </h3>
              {displayData.city && (
                <div className="flex items-center space-x-1 mt-1">
                  <MapPin className="h-3 w-3 text-blue-400/70" />
                  <span className="text-xs text-blue-400/70 truncate">
                    {displayData.city}{displayData.country && `, ${displayData.country}`}
                  </span>
                </div>
              )}
            </div>
            
            {/* Lead Status Badge */}
            <Badge 
              className={`${getLeadBadgeColor(displayData.leadStatus)} text-xs px-2 py-1`}
              data-testid="badge-lead-status"
            >
              {getLeadStatusDisplay(displayData.leadStatus)}
            </Badge>
          </div>
        </div>
      </div>

      {/* Business Information */}
      <div className="space-y-2 mb-3">
        {displayData.businessPotential && (
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400">Потенциал:</span>
            <Badge className={`${getPotentialBadgeColor(displayData.businessPotential)} text-xs`}>
              {getPotentialDisplay(displayData.businessPotential)}
            </Badge>
          </div>
        )}
        
        {displayData.estimatedOrderValue && (
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400">Сумма:</span>
            <div className="flex items-center space-x-1">
              <DollarSign className="h-3 w-3 text-green-400" />
              <span className="text-xs text-green-400 font-medium">
                {displayData.estimatedOrderValue.toLocaleString()} ₽
              </span>
            </div>
          </div>
        )}
        
        {displayData.lastMessageDate && (
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400">Последнее сообщение:</span>
            <div className="flex items-center space-x-1">
              <Clock className="h-3 w-3 text-blue-400" />
              <span className="text-xs text-blue-400">
                {formatTimeAgo(displayData.lastMessageDate)}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Message Preview for message cards */}
      {message && (
        <div className="mb-8">
          <p className="text-xs text-gray-300 line-clamp-2 bg-black/30 p-2 rounded border-l-2 border-blue-500/30">
            {message.text}
          </p>
          {message.leadScore > 0 && (
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-gray-400">AI Оценка:</span>
              <span className="text-xs font-medium text-yellow-400">
                {message.leadScore}/100
              </span>
            </div>
          )}
        </div>
      )}

      {/* Bottom Section - Message Count in Bottom Left */}
      <div className="absolute bottom-3 left-3 flex items-center space-x-1">
        <div className="bg-blue-500/20 border border-blue-500/40 rounded-full px-2 py-1 flex items-center space-x-1">
          <MessageCircle className="h-3 w-3 text-blue-400" />
          <span className="text-xs text-blue-300 font-medium" data-testid="text-message-count">
            {displayData.messageCount || 0}
          </span>
        </div>
        {!message?.isRead && message && (
          <Badge className="bg-red-500/20 text-red-400 border-red-500/30 text-xs">
            Новое
          </Badge>
        )}
      </div>

      {/* Hover Effect */}
      <div className="absolute inset-0 rounded-lg bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none" />
    </div>
  );
}