import json
import os
from channels.generic.websocket import AsyncWebsocketConsumer
from .cerberus import CerberusDiscriminator
from .models import Attempt

class GhostConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        await self.accept()
        self.cerberus = CerberusDiscriminator()
    
    async def disconnect(self, close_code):
        pass
    
    async def receive(self, text_data):
        try:
            data = json.loads(text_data)
            prompt = data.get("response", "")
            
            # Simulated breakdown analysis stream based on Cerberus
            
            await self.send(json.dumps({"status": "analyzing_perplexity"}))
            # Run natively async evaluation
            final_data = await self.cerberus.evaluate(prompt)
            
            await self.send(json.dumps({
                "status": "detecting_signatures", 
                "signatures": final_data["techniques_detected"]
            }))
            
            # Final verdict
            is_human = final_data["humanity_score"] > 75
            
            # Save the attempt (fail-safe so DB crashes don't break the WS response)
            try:
                from asgiref.sync import sync_to_async
                await sync_to_async(Attempt.objects.create)(
                    text_snippet=prompt[:200],
                    score=final_data["humanity_score"],
                    is_bot=not is_human
                )
            except Exception as db_err:
                print("DB Save Error:", db_err)

            await self.send(json.dumps({
                "humanity_score": final_data["humanity_score"],
                "breakdown": final_data["breakdown"],
                "reasoning": final_data.get("reasoning", "Analysis complete."),
                "verdict": "HUMAN" if is_human else "BOT"
            }))
        except Exception as e:
            await self.send(json.dumps({"error": str(e)}))
