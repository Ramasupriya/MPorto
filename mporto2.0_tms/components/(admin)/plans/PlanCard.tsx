"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Star, Crown, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { PricingPlan, BillingCycle } from "./plan.types";

interface PlanCardProps {
  plan: PricingPlan;
  billingCycle: BillingCycle;
  onCtaClick: (plan: PricingPlan) => void;
  isHovered?: boolean;
  onHoverChange?: (hovered: boolean) => void;
}

export function PlanCard({ plan, billingCycle, onCtaClick, isHovered = false, onHoverChange }: PlanCardProps) {
  const [internalHovered, setInternalHovered] = useState(false);
  const hovered = onHoverChange ? isHovered : internalHovered;

  const handleHoverChange = (newHovered: boolean) => {
    if (onHoverChange) {
      onHoverChange(newHovered);
    } else {
      setInternalHovered(newHovered);
    }
  };

  const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
  const priceLabel = billingCycle === 'monthly' ? 'per month' : 'per year';
  const savings = billingCycle === 'yearly' ? 'Save 20%' : null;

  const getPlanIcon = () => {
    switch (plan.type) {
      case 'basic':
        return <Star className="w-5 h-5 text-blue-600" />;
      case 'professional':
        return <Zap className="w-5 h-5 text-purple-600" />;
      case 'enterprise':
        return <Crown className="w-5 h-5 text-yellow-600" />;
      default:
        return <Star className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: plan.type === 'basic' ? 0 : plan.type === 'professional' ? 0.1 : 0.2 }}
      onHoverStart={() => handleHoverChange(true)}
      onHoverEnd={() => handleHoverChange(false)}
      style={{ zIndex: hovered ? 10 : plan.popular ? 5 : 1 }}
    >
      {/* Most Popular Badge */}
      {plan.popular && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.3 }}
          className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20"
        >
          <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-1 text-sm font-medium shadow-lg">
            Most Popular
          </Badge>
        </motion.div>
      )}

      <motion.div
        className="h-full"
        animate={{
          scale: hovered ? 1.05 : plan.popular ? 1.02 : 1,
          y: hovered ? -8 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30,
        }}
      >
        <Card
          className={`
            relative h-full rounded-2xl border-0 shadow-lg transition-all duration-300
            ${hovered
              ? 'shadow-2xl bg-white'
              : plan.popular
                ? 'shadow-xl bg-gradient-to-br from-white to-purple-50/30'
                : 'shadow-lg bg-white hover:shadow-xl'
            }
            ${hovered ? 'ring-2 ring-purple-200 ring-opacity-50' : ''}
          `}
        >
          {/* Subtle background glow on hover */}
          {hovered && (
            <motion.div
              className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-100/20 to-blue-100/20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
          )}

          <CardHeader className="text-center pb-4">
            <motion.div
              className="flex justify-center mb-3"
              animate={{ scale: hovered ? 1.1 : 1 }}
              transition={{ duration: 0.2 }}
            >
              {getPlanIcon()}
            </motion.div>

            <motion.h3
              className="text-2xl font-bold text-gray-900 mb-2"
              animate={{ scale: hovered ? 1.02 : 1 }}
              transition={{ duration: 0.2 }}
            >
              {plan.name}
            </motion.h3>

            <motion.p
              className="text-gray-600 text-sm"
              animate={{ opacity: hovered ? 0.9 : 1 }}
              transition={{ duration: 0.2 }}
            >
              {plan.tagline}
            </motion.p>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col">
            {/* Pricing */}
            <div className="text-center mb-6">
              <motion.div
                className="flex items-baseline justify-center gap-1 mb-2"
                animate={{ scale: hovered ? 1.05 : 1 }}
                transition={{ duration: 0.2 }}
              >
                <span className="text-4xl font-bold text-gray-900">
                  ${price}
                </span>
                <span className="text-gray-600 text-lg">
                  /{billingCycle === 'monthly' ? 'mo' : 'yr'}
                </span>
              </motion.div>

              {savings && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.3 }}
                  className="text-green-600 text-sm font-medium"
                >
                  {savings}
                </motion.div>
              )}

              <p className="text-gray-500 text-xs mt-1">
                {priceLabel}
              </p>
            </div>

            {/* Features */}
            <div className="flex-1 mb-6">
              <motion.ul
                className="space-y-3"
                initial="hidden"
                animate="visible"
                variants={{
                  visible: {
                    transition: {
                      staggerChildren: 0.05,
                    },
                  },
                }}
              >
                {plan.features.map((feature, index) => (
                  <motion.li
                    key={index}
                    className="flex items-start gap-3"
                    variants={{
                      hidden: { opacity: 0, x: -10 },
                      visible: {
                        opacity: hovered ? 1 : 0.9,
                        x: 0,
                        transition: { duration: 0.3 }
                      },
                    }}
                  >
                    <motion.div
                      animate={{
                        scale: hovered ? 1.1 : 1,
                        color: hovered ? "#7c3aed" : "#10b981"
                      }}
                      transition={{ duration: 0.2 }}
                      className="mt-0.5"
                    >
                      <Check className="w-4 h-4 text-green-500" />
                    </motion.div>
                    <span className="text-gray-700 text-sm leading-relaxed">
                      {feature}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>

            {/* CTA Button */}
            <motion.div
              animate={{
                y: hovered ? -2 : 0,
              }}
              transition={{ duration: 0.2 }}
            >
              <Button
                className={`
                  w-full py-3 px-6 text-sm font-semibold rounded-xl transition-all duration-300
                  ${plan.ctaAction === 'contact-sales'
                    ? 'bg-gray-900 hover:bg-gray-800 text-white'
                    : plan.ctaAction === 'upgrade'
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white'
                      : 'bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400'
                  }
                  ${hovered ? 'shadow-lg transform scale-[1.02]' : ''}
                `}
                onClick={() => onCtaClick(plan)}
              >
                {plan.ctaText}
              </Button>
            </motion.div>

            {plan.description && (
              <motion.p
                className="text-center text-xs text-gray-500 mt-3"
                animate={{ opacity: hovered ? 0.8 : 0.6 }}
                transition={{ duration: 0.2 }}
              >
                {plan.description}
              </motion.p>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
